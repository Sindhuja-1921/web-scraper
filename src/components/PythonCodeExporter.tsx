import React, { useState } from 'react';
import { ColumnDefinition } from '../types';
import { Copy, Check, Terminal, FileCode, Play, Award } from 'lucide-react';

interface PythonCodeExporterProps {
  columns: ColumnDefinition[];
  templateUrl: string;
  aiSoupCode?: string;
  aiScrapyCode?: string;
}

export default function PythonCodeExporter({ columns, templateUrl, aiSoupCode, aiScrapyCode }: PythonCodeExporterProps) {
  const [activeTab, setActiveTab] = useState<'bs4' | 'scrapy'>('bs4');
  const [copied, setCopied] = useState<boolean>(false);

  // Intelligently infer card selector relative tags
  const firstColSelector = columns[0]?.selector || '';
  const firstSelectorPart = firstColSelector.split(' ')[0] || 'div.product-card';
  const cardSelector = firstSelectorPart.trim();

  // Dynamically compile a top-quality, production-ready Python BeautifulSoup code
  const getDynamicBs4Code = () => {
    if (aiSoupCode) return aiSoupCode;

    const columnSelectorsCode = columns.map(col => {
      // Clean target attribute calls inside BeautifulSoup elements
      let selectMethod = `card.select_one("${col.selector.replace(cardSelector, '').trim() || '*'}")`;
      if (!col.selector.replace(cardSelector, '').trim()) {
        selectMethod = `card`; // if it refers to the card itself
      }

      let extractionCall = '';
      if (col.extractAttr === 'href') {
        extractionCall = `${selectMethod}.get("href") if ${selectMethod} else None`;
      } else if (col.extractAttr === 'src') {
        extractionCall = `${selectMethod}.get("src") if ${selectMethod} else None`;
      } else if (col.extractAttr === 'class') {
        extractionCall = `", ".join(${selectMethod}.get("class", [])) if ${selectMethod} else None`;
      } else {
        extractionCall = `${selectMethod}.get_text(strip=True) if ${selectMethod} else None`;
      }

      return `            item["${col.name}"] = ${extractionCall}`;
    }).join('\n');

    return `import requests
from bs4 import BeautifulSoup
import json
import time

# Target Web Resource API or Directory Endpoint
URL = "${templateUrl || 'https://books-to-scrape-sandbox.io'}"

# Inject professional browser headers to prevent getting rate-limited or filtered by Cloudflare
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": "https://google.com"
}

def extract_dataset():
    print(f"[*] Initiating request to target URL: {URL}...")
    try:
        response = requests.get(URL, headers=HEADERS, timeout=15)
        response.raise_for_status() # Raise errors for 4xx or 5xx codes
    except requests.RequestException as e:
        print(f"[-] Execution stopped: Network or DNS transport error: {e}")
        return []

    print("[+] HTML document retrieved successfully! parsing DOM tree...")
    soup = BeautifulSoup(response.content, "html.parser")
    
    extracted_items = []
    
    # Group listings using outer card wrapper selector: "${cardSelector}"
    listings = soup.select("${cardSelector}")
    print(f"[*] Found {len(listings)} matched nodes matching selector: '${cardSelector}'")

    for index, card in enumerate(listings, start=1):
        try:
            item = {}
            # Extract attributes relative to individual card parent boundaries
${columnSelectorsCode}
            
            extracted_items.append(item)
            print(f"[+] Loaded item idx {index}: {item.get('${columns[0]?.name || "item"}')}")
        except Exception as inline_err:
            print(f"[-] Skipped node record {index} due to unexpected structure layout: {inline_err}")
            continue
            
        # Throttles loop execution slightly to mimic human speed delays
        time.sleep(0.05)

    print(f"\\n[+] Scraping Complete. Compiled {len(extracted_items)} structured items!")
    return extracted_items

if __name__ == "__main__":
    data = extract_dataset()
    
    # Save output locally as clean structured JSON
    filename = "extracted_dataset.json"
    with open(filename, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4, ensure_ascii=False)
    
    print(f"[+] Successfully exported compiled data into file '{filename}'!")
`;
  };

  // Compile high-performance Scrapy Crawler python script
  const getDynamicScrapyCode = () => {
    if (aiScrapyCode) return aiScrapyCode;

    const scrapyYieldFields = columns.map(col => {
      const relSelector = col.selector.replace(cardSelector, '').trim() || '*';
      let extractionCall = '';

      if (col.extractAttr === 'href') {
        extractionCall = `card.css("${relSelector}::attr(href)").get()`;
      } else if (col.extractAttr === 'src') {
        extractionCall = `card.css("${relSelector}::attr(src)").get()`;
      } else if (col.extractAttr === 'class') {
        extractionCall = `card.css("${relSelector}::attr(class)").get()`;
      } else {
        extractionCall = `card.css("${relSelector}::text").get(default="").strip()`;
      }

      return `                "${col.name}": ${extractionCall},`;
    }).join('\n');

    return `import scrapy
import json

class AdaptiveWebsiteSpider(scrapy.Spider):
    name = "web_data_spider"
    
    # Starting paths URLs arrays
    start_urls = ["${templateUrl || 'https://books-to-scrape-sandbox.io'}"]
    
    # Config setup custom crawler headers and concurrency limit rules
    custom_settings = {
        "USER_AGENT": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "CONCURRENT_REQUESTS": 16,
        "DOWNLOAD_DELAY": 0.5, # Safe respect rate-limit interval
        "FEED_EXPORT_ENCODING": "utf-8"
    }

    def parse(self, response):
        self.log(f"[*] Fetched HTML feed successfully. Parsing selector cards: '${cardSelector}'...")
        
        # Select individual wrapper items lists
        for card in response.css("${cardSelector}"):
            yield {
${scrapyYieldFields}
            }

        # Pagination Crawler Traversal Logic:
        # Targets standard anchor list buttons tags like 'a.next' or 'li.next a'
        next_page = response.css("a.next::attr(href), li.next a::attr(href), a[class*='next']::attr(href)").get()
        if next_page:
            self.log(f"[+] Pagination trigger detected: following path {next_page}...")
            yield response.follow(next_page, callback=self.parse)
`;
  };

  const handleCopy = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentCode = activeTab === 'bs4' ? getDynamicBs4Code() : getDynamicScrapyCode();

  return (
    <div className="bg-[#0D0D0D] border border-white/5 rounded-xl overflow-hidden shadow-md">
      {/* Tab select headers */}
      <div className="bg-[#050505] px-5 py-3 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-white text-sm tracking-wide">AUTO-GENERATED SCRAPER CODE</h3>
        </div>
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/5">
          <button
            onClick={() => setActiveTab('bs4')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition border cursor-pointer ${
              activeTab === 'bs4' 
                ? 'bg-white/5 border-white/10 text-white shadow-sm font-bold' 
                : 'text-zinc-450 hover:text-white border-transparent'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>BeautifulSoup (Requests)</span>
          </button>
          <button
            onClick={() => setActiveTab('scrapy')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition border cursor-pointer ${
              activeTab === 'scrapy' 
                ? 'bg-white/5 border-white/10 text-white shadow-sm font-bold' 
                : 'text-zinc-450 hover:text-white border-transparent'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Scrapy Spider</span>
          </button>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Learning quick explanation card */}
        <div className="bg-[#050505]/60 p-4 border border-white/5 rounded-lg flex items-start gap-3 animate-fade-in">
          <Award className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <span className="font-bold text-zinc-200 block">How to run this Python script:</span>
            <p className="text-zinc-400 leading-relaxed">
              {activeTab === 'bs4' ? (
                <>
                  1. Install required dependencies: <code className="text-emerald-400 font-mono bg-[#050505] px-1 py-0.5 rounded border border-white/5">pip install requests beautifulsoup4</code><br />
                  2. Save the code into a file e.g., <code className="text-emerald-400 font-mono">scraper.py</code> and execute it using <code className="text-emerald-400 font-mono">python scraper.py</code>.
                </>
              ) : (
                <>
                  1. Install required framework: <code className="text-emerald-400 font-mono bg-[#050505] px-1 py-0.5 rounded border border-white/5">pip install scrapy</code><br />
                  2. Run the standalone spider yielding a CSV using: <code className="text-emerald-400 font-mono">scrapy runspider spider.py -o output.csv</code>.
                </>
              )}
            </p>
          </div>
        </div>

        {/* Code display terminal block */}
        <div className="relative group">
          <button 
            onClick={() => handleCopy(currentCode)}
            className="absolute top-3 right-3 opacity-85 hover:opacity-100 flex items-center gap-1 bg-[#0D0D0D] hover:bg-[#141414] text-slate-200 text-xs px-2.5 py-1.5 rounded border border-white/10 transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Script</span>
              </>
            )}
          </button>
          <pre className="p-4 bg-[#050505] border border-white/5 rounded-lg overflow-auto max-h-[480px] font-mono text-xs text-indigo-300 leading-relaxed scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-[#050505]">
            <code>{currentCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
