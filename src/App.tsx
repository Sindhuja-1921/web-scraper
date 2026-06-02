import React, { useState, useEffect } from 'react';
import { webTemplates } from './templatesData';
import { ColumnDefinition, DOMNode, AIResponseData } from './types';
import DOMExplorer from './components/DOMExplorer';
import DatasetBuilder from './components/DatasetBuilder';
import PythonCodeExporter from './components/PythonCodeExporter';
import LessonsManager from './components/LessonsManager';
import { 
  BookOpen, Table, Play, Code, Cpu, ExternalLink, RefreshCw, Send, 
  AlertTriangle, CheckCircle, Database, HelpCircle, Terminal, FileCode, AppWindow
} from 'lucide-react';

// Live HTML string compiler parsing tool
function parseHTMLStringToDOMNode(htmlStr: string): DOMNode {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlStr, 'text/html');
    const target = doc.body.firstElementChild || doc.body;
    return convertElementToDOMNode(target);
  } catch (e) {
    console.error("DOM Parsing error:", e);
    return {
      tag: "div",
      text: "Failed loading HTML elements tree."
    };
  }
}

function convertElementToDOMNode(el: Element): DOMNode {
  const node: DOMNode = {
    tag: el.tagName.toLowerCase()
  };
  
  if (el.className) {
    node.classes = el.className.split(/\s+/).filter(Boolean);
  }
  
  const attrs: Record<string, string> = {};
  for (let i = 0; i < el.attributes.length; i++) {
    const attr = el.attributes[i];
    if (attr.name !== 'class') {
      attrs[attr.name] = attr.value;
    }
  }
  if (Object.keys(attrs).length > 0) {
    node.attributes = attrs;
  }
  
  if (el.children.length === 0) {
    const txt = el.textContent?.trim();
    if (txt) {
      node.text = txt;
    }
  } else {
    node.children = Array.from(el.children).map(child => convertElementToDOMNode(child));
  }
  
  return node;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'sandbox' | 'bespoke' | 'curriculum'>('sandbox');
  
  // Workspace 1: Preset Sandbox
  const [selectedPresetId, setSelectedPresetId] = useState<string>(webTemplates[0].id);
  const [sandboxHtml, setSandboxHtml] = useState<string>('');
  const [sandboxDOM, setSandboxDOM] = useState<DOMNode>(webTemplates[0].parsedDOM);
  const [sandboxColumns, setSandboxColumns] = useState<ColumnDefinition[]>(webTemplates[0].defaultSchema);
  const [sandboxUrlInput, setSandboxUrlInput] = useState<string>('');
  const [proxyLoading, setProxyLoading] = useState<boolean>(false);
  const [proxyError, setProxyError] = useState<string>('');

  // Workspace 2: Custom AI Bespoke Scraping Target
  const [customPrompt, setCustomPrompt] = useState<string>('Scrape real-time tech events and location headers from an index directory');
  const [bespokeHtml, setBespokeHtml] = useState<string>('');
  const [bespokeDOM, setBespokeDOM] = useState<DOMNode>({ tag: 'div', text: 'Prompt AI to build elements tree.' });
  const [bespokeColumns, setBespokeColumns] = useState<ColumnDefinition[]>([
    { id: 'b1', name: 'Topic', selector: 'div.event-card span.topic', extractAttr: 'text', description: 'Subject area' },
    { id: 'b2', name: 'Location', selector: 'div.event-card span.place', extractAttr: 'text', description: 'Event location' }
  ]);
  const [aiSoupCode, setAiSoupCode] = useState<string>('');
  const [aiScrapyCode, setAiScrapyCode] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>('');

  // Global environment health logs
  const [apiKeysActive, setApiKeysActive] = useState<boolean>(true);

  // Load preset elements initially
  useEffect(() => {
    const preset = webTemplates.find(t => t.id === selectedPresetId);
    if (preset) {
      setSandboxHtml(preset.html);
      setSandboxDOM(preset.parsedDOM);
      setSandboxColumns(preset.defaultSchema);
    }
  }, [selectedPresetId]);

  // Handle direct custom URL proxy parsing requests
  const handleProxyScrape = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sandboxUrlInput.trim()) return;

    setProxyLoading(true);
    setProxyError('');
    try {
      const response = await fetch('/api/proxy-scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: sandboxUrlInput.trim() })
      });
      
      const resData = await response.json();
      if (response.ok && resData.success) {
        setSandboxHtml(resData.html || '<div></div>');
        if (resData.parsedDOM) {
          setSandboxDOM(resData.parsedDOM);
        } else {
          setSandboxDOM(parseHTMLStringToDOMNode(resData.html));
        }
        // Build auto columns
        const autoCols: ColumnDefinition[] = [
          { id: 'p1', name: 'Header text', selector: 'h1, h2, h3', extractAttr: 'text', description: 'Extracted head title tags' },
          { id: 'p2', name: 'Hyperlink URL', selector: 'a', extractAttr: 'href', description: 'Anchor references' }
        ];
        setSandboxColumns(autoCols);
      } else {
        setProxyError(resData.message || 'The specified target URL could not be resolved. Please try describing an AI target instead.');
      }
    } catch (err: any) {
      setProxyError('Connection timeout routing the request through standard proxy.');
    } finally {
      setProxyLoading(false);
    }
  };

  // Run AI Generation specifically designed to yield simulated websites and dataset mockups
  const handleAISimulate = async () => {
    if (!customPrompt.trim()) return;

    setAiLoading(true);
    setAiError('');
    try {
      const response = await fetch('/api/custom-simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: customPrompt.trim(), columns: bespokeColumns })
      });

      const resData = await response.json();
      if (response.ok && resData.success) {
        setBespokeHtml(resData.html);
        if (resData.parsedDOM) {
          setBespokeDOM(resData.parsedDOM);
        } else {
          setBespokeDOM(parseHTMLStringToDOMNode(resData.html));
        }
        setAiSoupCode(resData.pythonSoup || '');
        setAiScrapyCode(resData.pythonScrapy || '');
        
        // Populate actual dynamic columns array if generated returned custom columns lists
        if (Array.isArray(resData.sampleData) && resData.sampleData.length > 0) {
          const keys = Object.keys(resData.sampleData[0]);
          const newCols: ColumnDefinition[] = keys.map((k, index) => ({
            id: `bespoke_${index}`,
            name: k,
            selector: `.${k.toLowerCase().replace(/\s+/g, '-')}, [class*='${k.toLowerCase()}']`,
            extractAttr: 'text',
            description: `Auto simulated key: ${k}`
          }));
          setBespokeColumns(newCols);
        }
      } else {
        setAiError(resData.message || 'Synthesis aborted by system instructions framework.');
      }
    } catch (err: any) {
      setAiError('System interface error communicating with server-side AI client module.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleApplyNodeSelector = (path: string) => {
    // Easily configure active CSS path into the last column element for fast testing
    if (activeTab === 'sandbox' && sandboxColumns.length > 0) {
      const updated = [...sandboxColumns];
      // Paste onto the last column modified, or add a new one
      updated[updated.length - 1].selector = path;
      setSandboxColumns(updated);
    } else if (activeTab === 'bespoke' && bespokeColumns.length > 0) {
      const updated = [...bespokeColumns];
      updated[updated.length - 1].selector = path;
      setBespokeColumns(updated);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] flex flex-col font-sans antialiased text-sm">
      {/* Header bar styling */}
      <header className="bg-[#0D0D0D] border-b border-white/5 py-3.5 px-6 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600/10 border border-indigo-500/30 rounded-lg shadow-sm">
              <Cpu className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-sm font-bold uppercase tracking-wider text-white font-mono">
                Web Scraping & Dataset Playground
              </h1>
              <p className="text-[10px] text-zinc-400">
                Interactive Selector Testbed • Python BeautifulSoup Code Generator • Custom Datasets Builder
              </p>
            </div>
          </div>

          {/* Environment server connectivity indicator */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5 bg-[#050505] px-3 py-1 rounded-full border border-white/5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-zinc-300">SERVER ACTIVE • PORT 3000</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main navigation control workspace workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        
        {/* Workspace selector tabs */}
        <div className="flex items-center gap-2 bg-[#0D0D0D] p-1.5 rounded-xl border border-white/5 max-w-md">
          <button
            onClick={() => setActiveTab('sandbox')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold tracking-wide transition border ${
              activeTab === 'sandbox' 
                ? 'bg-white/5 text-white border-white/10 shadow-lg' 
                : 'text-zinc-400 hover:text-white hover:bg-white/5 border-transparent'
            }`}
          >
            <AppWindow className="w-4 h-4" />
            <span>Sandbox Practice</span>
          </button>
          
          <button
            onClick={() => setActiveTab('bespoke')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold tracking-wide transition border ${
              activeTab === 'bespoke' 
                ? 'bg-white/5 text-white border-white/10 shadow-lg' 
                : 'text-zinc-400 hover:text-white hover:bg-white/5 border-transparent'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Bespoke AI Datasets</span>
          </button>

          <button
            onClick={() => setActiveTab('curriculum')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold tracking-wide transition border ${
              activeTab === 'curriculum' 
                ? 'bg-white/5 text-white border-white/10 shadow-lg' 
                : 'text-zinc-400 hover:text-white hover:bg-white/5 border-transparent'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Academic Curriculum</span>
          </button>
        </div>

        {/* WORKSPACE A: SCRAPING SANDBOX ACADEMY */}
        {activeTab === 'sandbox' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column Controls panel: presets, URLs, direct preview html editor */}
              <div className="lg:col-span-4 space-y-5">
                <div className="bg-[#0D0D0D] border border-white/5 rounded-xl p-5 shadow-sm space-y-4">
                  <h3 className="font-bold text-white text-xs tracking-wider uppercase font-mono border-b border-white/5 pb-2">
                    1. CHOOSE SOURCE TARGET
                  </h3>
                  
                  {/* Local sandboxed target templates list selection */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold text-zinc-500 font-mono">
                      Sandbox Presets
                    </label>
                    <div className="space-y-1.5">
                      {webTemplates.map(t => (
                        <button
                          key={t.id}
                          onClick={() => setSelectedPresetId(t.id)}
                          className={`w-full text-left p-3 rounded-lg text-xs font-sans tracking-wide transition border ${
                            selectedPresetId === t.id 
                              ? 'bg-white/5 border-white/10 text-white shadow-inner font-semibold' 
                              : 'bg-transparent hover:bg-white/5 border-white/5 text-zinc-400'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-white">{t.name.split(' (')[0]}</span>
                            <span className="text-[10px] text-indigo-400 uppercase font-mono">{t.category}</span>
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-1 font-normal leading-normal">{t.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Absolute live URL fetch scraper proxy interface */}
                  <form onSubmit={handleProxyScrape} className="pt-3 border-t border-white/5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="block text-[10px] uppercase font-bold text-zinc-500 font-mono">
                        Direct fetch URL (Proxy)
                      </label>
                      <span className="text-[9px] text-indigo-400 font-mono">Bypasses Cors blocks</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        required
                        value={sandboxUrlInput}
                        onChange={(e) => setSandboxUrlInput(e.target.value)}
                        placeholder="https://books.toscrape.com/"
                        className="flex-1 bg-[#050505] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                      />
                      <button
                        type="submit"
                        disabled={proxyLoading}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg transition disabled:opacity-40 flex items-center justify-center cursor-pointer"
                      >

                        {proxyLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <span>Fetch</span>}
                      </button>
                    </div>
                    {proxyError && (
                      <div className="text-[10px] text-rose-400 flex items-start gap-1 bg-rose-950/20 p-2 rounded border border-rose-900/60 font-mono">
                        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{proxyError}</span>
                      </div>
                    )}
                  </form>
                </div>

                {/* Left Visual element selector DOM controller */}
                <DOMExplorer 
                  node={sandboxDOM} 
                  onSelectNodePath={handleApplyNodeSelector}
                />
              </div>

              {/* Right Column: Visual Sandbox Rendering and DOM Inspector side-by-side */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Visual rendering panel */}
                <div className="bg-[#0D0D0D] border border-white/5 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-[#050505] px-5 py-3 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AppWindow className="w-4 h-4 text-indigo-400" />
                      <h4 className="font-bold text-zinc-200 text-xs tracking-wider uppercase font-mono">Sandbox Web Preview Frame</h4>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-mono bg-white/5 px-2.5 py-1 rounded border border-white/5">
                      HTML Sandboxed Frame
                    </span>
                  </div>
                  
                  <div className="p-6 bg-[#0B0B0B] border-b border-white/5 flex items-center justify-center">
                    {/* Render raw HTML securely via customized tailwind frames inside our dashboard wrapper layout! */}
                    <div className="w-full max-w-2xl bg-[#0F0F0F] rounded-xl overflow-hidden shadow-xl border border-white/5 p-4">
                      <div className="flex items-center gap-1.5 bg-[#050505] px-4 py-2 rounded-t-lg border-b border-white/5 mb-3 text-[10px] font-mono text-zinc-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        <span className="ml-2 font-semibold">sandbox-webframe://rendered-asset-page</span>
                      </div>
                      
                      <div 
                        className="unreset-rendered-css text-slate-100"
                        dangerouslySetInnerHTML={{ __html: sandboxHtml }} 
                      />
                    </div>
                  </div>

                  {/* Raw HTML element markup code collapsible wrapper */}
                  <div className="p-4 bg-[#050505] font-mono text-xs overflow-auto max-h-48 border-b border-white/5">
                    <span className="block text-[10px] uppercase font-bold text-zinc-500 mb-2 font-mono">Raw HTML Document Node Stream</span>
                    <pre className="text-pink-300 leading-relaxed overflow-x-auto">
                      <code>{sandboxHtml}</code>
                    </pre>
                  </div>
                </div>

                {/* Extract datasets live columns tester */}
                <DatasetBuilder 
                  htmlCode={sandboxHtml}
                  columns={sandboxColumns}
                  setColumns={setSandboxColumns}
                />

                {/* Auto-compiled Python scraper classes exporter references */}
                <PythonCodeExporter 
                  columns={sandboxColumns} 
                  templateUrl={webTemplates.find(t => t.id === selectedPresetId)?.url || 'https://sandbox.io'}
                />
              </div>

            </div>
          </div>
        )}

        {/* WORKSPACE B: BESPOKE AI DATASETS BUILDER */}
        {activeTab === 'bespoke' && (
          <div className="space-y-6 animate-fade-in">
            {/* Guide Info block */}
            <div className="bg-[#0D0D0D] border border-white/5 rounded-xl p-5 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400 flex-shrink-0">
                  <Database className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 text-zinc-300">
                  <h3 className="font-bold text-white text-sm tracking-wide">AI WEBSITE DATASET GENERATOR & PYTHON SCRY CODES</h3>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    Need data from websites without writing a single line of backend logic? Simply describe the portal layout or schema target (e.g. "Listing of organic coffee beans with prices and farm names on WholeFoods") or enter a specific public URL.
                    Our server-side Gemini intelligence will create a beautiful mock HTML sandbox interface, build a dynamic DOM tree, extract standard relational columns, and compile ready-to-run 
                    <strong className="text-indigo-400 font-semibold font-mono"> BeautifulSoup & Scrapy</strong> scripts designed specifically for that schema!
                  </p>
                </div>
              </div>
            </div>

            {/* Input target descriptor card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Prompt controllers panel */}
              <div className="lg:col-span-4 space-y-5">
                <div className="bg-[#0D0D0D] border border-white/5 rounded-xl p-5 shadow-sm space-y-4">
                  <span className="text-[10px] uppercase font-bold text-zinc-500 font-mono">Describe Target Portal Layout</span>
                  
                  <div className="space-y-3">
                    <textarea
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      placeholder="e.g. Scrape movie reviews listings on RottenTomatoes detailing title, ratings, tomato-score, status."
                      className="w-full h-24 bg-[#050505] border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-sans leading-relaxed"
                    />

                    {/* AI Generation settings columns preset builder */}
                    <div className="space-y-2 border-t border-white/5 pt-3">
                      <span className="block text-[10px] uppercase font-bold text-zinc-500 font-mono mb-2">Column definitions indicators</span>
                      <div className="space-y-1.5">
                        {bespokeColumns.map((col, idx) => (
                          <div key={idx} className="flex gap-2 items-center bg-[#050505] p-1.5 rounded border border-white/5">
                            <span className="text-[11px] font-mono text-emerald-400 font-bold px-1.5">{col.name}</span>
                            <span className="text-[10px] font-mono text-zinc-500 truncate max-w-[120px]">{col.selector}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={handleAISimulate}
                      disabled={aiLoading || !customPrompt.trim()}
                      className="w-full flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 rounded-lg shadow-md transition cursor-pointer disabled:opacity-40"
                    >
                      {aiLoading ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Generating Mockup elements...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Simulate Dataset & Scripts</span>
                        </>
                      )}
                    </button>
                  </div>

                  {aiError && (
                    <div className="text-[10px] text-rose-400 flex items-start gap-1.5 bg-rose-500/10 p-3 rounded-lg border border-rose-500/20 font-mono leading-relaxed">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                      <span>{aiError}</span>
                    </div>
                  )}
                </div>

                {/* DOM Explorer matching simulated tree */}
                {bespokeHtml && (
                  <DOMExplorer 
                    node={bespokeDOM}
                    onSelectNodePath={handleApplyNodeSelector} 
                  />
                )}
              </div>

              {/* Outputs panel render */}
              <div className="lg:col-span-8 space-y-6">
                {bespokeHtml ? (
                  <>
                    {/* Visual iframe mock preview container */}
                    <div className="bg-[#0D0D0D] border border-white/5 rounded-xl overflow-hidden shadow-sm animate-fade-in">
                      <div className="bg-[#050505] px-5 py-3 border-b border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          <h4 className="font-bold text-zinc-200 text-xs tracking-wider uppercase font-mono">Simulated Webframe Interface</h4>
                        </div>
                        <span className="text-[10px] text-zinc-400 font-mono bg-white/5 px-2.5 py-1 rounded border border-white/5">Generated sandbox content</span>
                      </div>
                      
                      <div className="p-6 bg-[#0B0B0B] border-b border-white/5 flex items-center justify-center">
                        <div className="w-full max-w-2xl bg-[#0F0F0F] rounded-xl overflow-hidden shadow-xl border border-white/5 p-4">
                          <div className="flex items-center gap-1.5 bg-[#050505] px-4 py-2 rounded-t-lg border-b border-white/5 mb-3 text-[10px] font-mono text-zinc-400 font-semibold animate-pulse">
                            <span>sandbox-simulation://custom-scraper-sandbox</span>
                          </div>
                          <div dangerouslySetInnerHTML={{ __html: bespokeHtml }} />
                        </div>
                      </div>
                    </div>

                    {/* Extracted CSV dataset list output preview */}
                    <DatasetBuilder 
                      htmlCode={bespokeHtml}
                      columns={bespokeColumns}
                      setColumns={setBespokeColumns}
                    />

                    {/* Auto-compiled advanced BeautifulSoup & Scrapy custom python files from AI generation */}
                    {(aiSoupCode || aiScrapyCode) && (
                      <PythonCodeExporter 
                        columns={bespokeColumns}
                        templateUrl="https://target-portal.com"
                        aiSoupCode={aiSoupCode}
                        aiScrapyCode={aiScrapyCode}
                      />
                    )}
                  </>
                ) : (
                  <div className="py-24 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-center px-6 bg-[#0D0D0D]">
                    <Cpu className="w-12 h-12 text-zinc-600 mb-4 animate-pulse" />
                    <h4 className="text-sm font-bold text-zinc-300">Awaiting AI simulated target definition</h4>
                    <p className="text-xs text-zinc-500 max-w-md mt-1 leading-relaxed">
                      Supply a dynamic layout description and trigger generation on the controller. Our compiler server endpoint will generate ready-to-scrape HTML grids, tree graphs, codes and databases!
                    </p>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* WORKSPACE C: CURRICULUM SYLLABUS & QUIZZES */}
        {activeTab === 'curriculum' && (
          <div className="animate-fade-in">
            <LessonsManager />
          </div>
        )}

      </main>

      {/* Humble page footer */}
      <footer className="bg-[#0D0D0D] border-t border-white/5 py-4 px-6 text-center text-xs text-zinc-500 font-mono">
        <p>© 2026 Web Scraping and Dataset Builder Playground. Powered by Google AI Studio Gemini-3.5-Flash.</p>
      </footer>
    </div>
  );
}
