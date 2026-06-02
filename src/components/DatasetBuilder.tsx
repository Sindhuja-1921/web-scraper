import React, { useState, useEffect } from 'react';
import { ColumnDefinition } from '../types';
import { Plus, Trash2, Download, Table, Edit3, CheckCircle, Database, HelpCircle } from 'lucide-react';

interface DatasetBuilderProps {
  htmlCode: string;
  columns: ColumnDefinition[];
  setColumns: React.Dispatch<React.SetStateAction<ColumnDefinition[]>>;
}

export default function DatasetBuilder({ htmlCode, columns, setColumns }: DatasetBuilderProps) {
  const [extractedRows, setExtractedRows] = useState<Record<string, string>[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Local sandbox parser to extract real-time data using the browser selectors engine!
  useEffect(() => {
    if (!htmlCode) {
      setExtractedRows([]);
      return;
    }

    try {
      // Create isolated sandbox document fragment
      const sandbox = document.createElement('div');
      sandbox.innerHTML = htmlCode;

      // Extract details column by column
      const colDataMap: Record<string, string[]> = {};
      let maxLen = 0;

      columns.forEach((col) => {
        if (!col.selector.trim()) {
          colDataMap[col.name] = [];
          return;
        }

        try {
          const elements = sandbox.querySelectorAll(col.selector);
          const results: string[] = [];

          elements.forEach((el) => {
            let extractedVal = '';
            if (col.extractAttr === 'text') {
              extractedVal = el.textContent?.trim() || '';
            } else if (col.extractAttr === 'href') {
              extractedVal = el.getAttribute('href')?.trim() || '';
            } else if (col.extractAttr === 'src') {
              extractedVal = el.getAttribute('src')?.trim() || '';
            } else if (col.extractAttr === 'class') {
              extractedVal = el.getAttribute('class')?.trim() || '';
            } else {
              extractedVal = el.textContent?.trim() || '';
            }
            results.push(extractedVal);
          });

          colDataMap[col.name] = results;
          if (results.length > maxLen) {
            maxLen = results.length;
          }
        } catch (selectorErr) {
          colDataMap[col.name] = []; // Fallback for invalid selector syntaxes
        }
      });

      // Construct structured relational rows
      const unifiedRows: Record<string, string>[] = [];
      for (let i = 0; i < maxLen; i++) {
        const rowObj: Record<string, string> = {};
        columns.forEach((col) => {
          const arr = colDataMap[col.name] || [];
          rowObj[col.name] = arr[i] !== undefined ? arr[i] : '—';
        });
        unifiedRows.push(rowObj);
      }

      setExtractedRows(unifiedRows);
      if (unifiedRows.length > 0) {
        setStatusMessage(`Successfully extracted ${unifiedRows.length} structured rows via CSS Selector paths.`);
      } else {
        setStatusMessage('No elements matched. Refine your CSS Selectors above to capture tags.');
      }
    } catch (err: any) {
      console.error(err);
      setStatusMessage('Error parsing DOM extraction tree.');
    }
  }, [htmlCode, columns]);

  const handleAddColumn = () => {
    const defaultIndex = columns.length + 1;
    const newCol: ColumnDefinition = {
      id: `custom_${Date.now()}`,
      name: `Column_${defaultIndex}`,
      selector: '.product-card .title',
      extractAttr: 'text',
      description: 'Custom extracted key attribute'
    };
    setColumns([...columns, newCol]);
  };

  const handleUpdateColumn = (id: string, updatedFields: Partial<ColumnDefinition>) => {
    setColumns(columns.map(c => c.id === id ? { ...c, ...updatedFields } : c));
  };

  const handleRemoveColumn = (id: string) => {
    if (columns.length <= 1) {
      alert("At least one target output column is required.");
      return;
    }
    setColumns(columns.filter(c => c.id !== id));
  };

  // Convert table records directly to downloads
  const handleExportCSV = () => {
    if (extractedRows.length === 0) return;
    
    const headers = columns.map(c => `"${c.name.replace(/"/g, '""')}"`).join(",");
    const csvRows = extractedRows.map(row => 
      columns.map(col => {
        const val = row[col.name] || '';
        return `"${val.replace(/"/g, '""')}"`;
      }).join(",")
    );

    const blob = new Blob([[headers, ...csvRows].join("\n")], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `scraped_dataset_${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJSON = () => {
    if (extractedRows.length === 0) return;
    const blob = new Blob([JSON.stringify(extractedRows, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `scraped_dataset_${Date.now()}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Target Schema Columns Decorator */}
      <div className="bg-[#0D0D0D] border border-white/5 rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-white text-sm tracking-wide">CUSTOM DATASET SCHEMA DESIGNER</h3>
          </div>
          <button 
            onClick={handleAddColumn}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-505 text-white font-medium text-xs px-3 py-1.5 rounded-lg transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Column</span>
          </button>
        </div>

        <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
          Define the keys for your final analysis dataset. For each column, specify the CSS Selector matching the tag in the DOM explorer and the extraction attribute.
        </p>

        <div className="space-y-3.5 max-h-[350px] overflow-auto pr-1">
          {columns.map((col) => (
            <div 
              key={col.id} 
              className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3.5 bg-transparent hover:bg-white/5 rounded-lg border border-white/5 transition"
            >
              {/* Column Name */}
              <div className="md:col-span-3">
                <label className="block text-[10px] uppercase font-semibold text-zinc-500 mb-1">Column Label</label>
                <input 
                  type="text"
                  value={col.name}
                  onChange={(e) => handleUpdateColumn(col.id, { name: e.target.value })}
                  className="w-full bg-[#050505] border border-white/10 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                  placeholder="e.g. Title"
                />
              </div>

              {/* CSS Selector path */}
              <div className="md:col-span-5">
                <label className="block text-[10px] uppercase font-semibold text-zinc-500 mb-1">
                  CSS Selector Path
                </label>
                <input 
                  type="text"
                  value={col.selector}
                  onChange={(e) => handleUpdateColumn(col.id, { selector: e.target.value })}
                  className="w-full bg-[#050505] border border-white/10 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                  placeholder="e.g. .book-card h3.title"
                />
              </div>

              {/* Extract Attr field */}
              <div className="md:col-span-3">
                <label className="block text-[10px] uppercase font-semibold text-zinc-500 mb-1">Pull Target</label>
                <select
                  value={col.extractAttr}
                  onChange={(e) => handleUpdateColumn(col.id, { extractAttr: e.target.value as any })}
                  className="w-full bg-[#050505] border border-white/10 rounded px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="text">Inner Text Content</option>
                  <option value="href">Link URL (href)</option>
                  <option value="src">Image URL (src)</option>
                  <option value="class">Class Names (class)</option>
                </select>
              </div>

              {/* Delete Icon */}
              <div className="md:col-span-1 flex items-end justify-center">
                <button
                  onClick={() => handleRemoveColumn(col.id)}
                  title="Delete column"
                  className="bg-transparent hover:bg-rose-950/40 text-zinc-500 hover:text-rose-400 p-2 rounded transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Extracted Results Grid */}
      <div className="bg-[#0D0D0D] border border-white/5 rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white text-sm tracking-wide">EXTRACTED DATASET OUTPUT PREVIEW</h3>
          </div>
          {extractedRows.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/5 font-medium text-xs px-3 py-1.5 rounded-lg transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={handleExportJSON}
                className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-505 text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>
            </div>
          )}
        </div>

        {/* Dynamic selector matches notification badge */}
        <div className="text-xs text-zinc-400 flex items-center gap-2 mb-4 bg-[#050505] px-3 py-2 rounded-lg border border-white/5 font-mono">
          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{statusMessage}</span>
        </div>

        {extractedRows.length > 0 ? (
          <div className="overflow-x-auto border border-white/5 rounded-lg max-h-[350px]">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#050505] text-zinc-400 border-b border-white/5 uppercase font-mono font-bold">
                  <th className="py-2.5 px-4 text-center w-12 border-r border-white/5">#</th>
                  {columns.map((col) => (
                    <th key={col.id} className="py-2.5 px-4 font-semibold tracking-wider">
                      {col.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-transparent">
                {extractedRows.map((row, rIndex) => (
                  <tr key={rIndex} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 px-4 text-center text-zinc-500 font-mono border-r border-white/5 bg-white/5">
                      {rIndex + 1}
                    </td>
                    {columns.map((col) => (
                      <td key={col.id} className="py-2.5 px-4 font-mono text-zinc-300">
                        {row[col.name]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 border border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center text-center px-4 bg-[#050505]/40 animate-fade-in">
            <HelpCircle className="w-8 h-8 text-zinc-650 mb-2" />
            <span className="text-xs text-zinc-450">No rows extracted. Check selector configurations or trigger AI simulated feeds.</span>
          </div>
        )}
      </div>
    </div>
  );
}
