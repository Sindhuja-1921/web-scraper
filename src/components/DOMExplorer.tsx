import React, { useState } from 'react';
import { DOMNode } from '../types';
import { ChevronDown, ChevronRight, Copy, Terminal } from 'lucide-react';

interface DOMExplorerProps {
  node: DOMNode;
  activeSelector?: string;
  onSelectNodePath?: (path: string) => void;
}

export default function DOMExplorer({ node, activeSelector, onSelectNodePath }: DOMExplorerProps) {
  // Simple recursive component to render nodes
  return (
    <div className="bg-[#0D0D0D] border border-white/5 rounded-xl p-4 shadow-inner">
      <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
        <Terminal className="w-4 h-4 text-indigo-400" />
        <span className="text-xs uppercase tracking-wider font-mono text-zinc-300 font-bold">Interactive HTML DOM Tree</span>
      </div>
      <p className="text-xs text-zinc-400 mb-3 font-sans leading-relaxed">
        Expand nesting nodes to study the HTML document hierarchy. Click any tag label to automatically capture its 
        <strong className="text-emerald-400 font-mono"> CSS Selector Path</strong>.
      </p>
      <div className="font-mono text-xs overflow-auto max-h-[420px] pr-2 scrollbar-thin scrollbar-thumb-zinc-800">
        <TreeNode item={node} currentPath="" onSelect={onSelectNodePath} />
      </div>
    </div>
  );
}

interface TreeNodeProps {
  key?: any;
  item: DOMNode;
  currentPath: string;
  onSelect?: (path: string) => void;
}

function TreeNode({ item, currentPath, onSelect }: TreeNodeProps) {
  const [expanded, setExpanded] = useState(true);

  // Build element selector query path representation
  const tagStr = item.tag;
  const classesStr = item.classes && item.classes.length > 0 ? `.${item.classes.slice(0, 2).join('.')}` : '';
  const mySelectorPath = currentPath ? `${currentPath} > ${tagStr}${classesStr}` : `${tagStr}${classesStr}`;

  const hasChildren = item.children && item.children.length > 0;
  const attrEntries = item.attributes ? Object.entries(item.attributes) : [];

  const handleCopySelector = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSelect) {
      onSelect(mySelectorPath);
    }
  };

  return (
    <div className="pl-3.5 border-l border-white/5 hover:border-indigo-500/40 py-0.5 transition-colors">
      <div 
        className="flex items-center gap-1.5 py-1.5 px-2 rounded hover:bg-white/5 cursor-pointer group transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        {hasChildren ? (
          <button className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5 rounded cursor-pointer">
            {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        ) : (
          <span className="w-4" />
        )}

        <span className="text-pink-400 font-semibold">&lt;{item.tag}</span>

        {item.classes && item.classes.length > 0 && (
          <span className="text-amber-300/90 font-mono" title="HTML Class list">
            {" "}class="<span className="underline decoration-dotted text-amber-200">{item.classes.join(' ')}</span>"
          </span>
        )}

        {attrEntries.map(([key, val]) => (
          <span key={key} className="text-indigo-300">
            {" "}{key}="<span className="text-indigo-200">{val}</span>"
          </span>
        ))}

        <span className="text-pink-400">&gt;</span>

        {item.text && (
          <span className="text-zinc-300 font-sans text-xs italic bg-[#050505] px-1 rounded ml-1 group-hover:text-white transition-colors">
            "{item.text.length > 40 ? `${item.text.substring(0, 38)}...` : item.text}"
          </span>
        )}

        {/* Floating helper selector tag details */}
        <button 
          onClick={handleCopySelector}
          title="Click to paste path as column CSS selector"
          className="ml-auto opacity-0 group-hover:opacity-100 flex items-center gap-1 text-[10px] bg-indigo-900 hover:bg-emerald-900 text-indigo-200 hover:text-emerald-200 px-1.5 py-0.5 rounded transition"
        >
          <Copy className="w-2.5 h-2.5" />
          <span>Copy Selector</span>
        </button>
      </div>

      {expanded && hasChildren && (
        <div className="mt-0.5 mb-1">
          {item.children?.map((child, index) => (
            <TreeNode 
              key={index}
              item={child} 
              currentPath={mySelectorPath} 
              onSelect={onSelect}
            />
          ))}
        </div>
      )}

      {expanded && (
        <div className="pl-6 text-pink-400 font-semibold py-0.5">
          &lt;/{item.tag}&gt;
        </div>
      )}
    </div>
  );
}
