import { WebTemplate } from './types';

export const webTemplates: WebTemplate[] = [
  {
    id: 't1',
    name: 'Books to Scrape (E-commerce Catalog)',
    category: 'E-commerce',
    url: 'https://books-to-scrape-sandbox.io',
    description: 'A simulation of standard online catalogs featuring custom cards, prices, stock indicators, and product links.',
    html: `<div class="books-container grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-slate-900 rounded-xl">
  <div class="book-card p-4 border border-slate-700 bg-slate-800 rounded-lg flex flex-col justify-between">
    <div class="thumbnail">
      <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300" alt="Learning Python" class="w-full h-32 object-cover rounded mb-3" />
    </div>
    <div class="book-info">
      <h3 class="title text-lg font-semibold text-slate-100">Learning Python</h3>
      <p class="author text-xs text-slate-400 mb-2">by Mark Lutz</p>
      <div class="rating-stars mb-2" data-stars="4">⭐⭐⭐⭐☆ (4.5)</div>
    </div>
    <div class="purchase-info mt-3 pt-3 border-t border-slate-700 flex items-center justify-between">
      <span class="price text-emerald-400 font-mono font-bold">$34.99</span>
      <span class="stock text-xs bg-emerald-900/40 text-emerald-300 px-2 py-0.5 rounded">In Stock</span>
    </div>
    <a href="/books/learning-python" class="btn-details mt-3 text-center bg-indigo-600 hover:bg-indigo-700 text-white text-xs py-1.5 rounded transition">View Book</a>
  </div>

  <div class="book-card p-4 border border-slate-700 bg-slate-800 rounded-lg flex flex-col justify-between">
    <div class="thumbnail">
      <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300" alt="Beautiful Soup guide" class="w-full h-32 object-cover rounded mb-3" />
    </div>
    <div class="book-info">
      <h3 class="title text-lg font-semibold text-slate-100">Web Scraping Mastery</h3>
      <p class="author text-xs text-slate-400 mb-2">by Sarah Holmes</p>
      <div class="rating-stars mb-2" data-stars="5">⭐⭐⭐⭐⭐ (5.0)</div>
    </div>
    <div class="purchase-info mt-3 pt-3 border-t border-slate-700 flex items-center justify-between">
      <span class="price text-emerald-400 font-mono font-bold">$19.50</span>
      <span class="stock text-xs bg-rose-900/40 text-rose-300 px-2 py-0.5 rounded">Out of Stock</span>
    </div>
    <a href="/books/web-scraping-mastery" class="btn-details mt-3 text-center bg-indigo-600 hover:bg-indigo-700 text-white text-xs py-1.5 rounded transition">View Book</a>
  </div>

  <div class="book-card p-4 border border-slate-700 bg-slate-800 rounded-lg flex flex-col justify-between">
    <div class="thumbnail">
      <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300" alt="Anarchist Cookbook" class="w-full h-32 object-cover rounded mb-3" />
    </div>
    <div class="book-info">
      <h3 class="title text-lg font-semibold text-slate-100">Scripting Automation</h3>
      <p class="author text-xs text-slate-400 mb-2">by John Doe</p>
      <div class="rating-stars mb-2" data-stars="3">⭐⭐⭐☆☆ (3.0)</div>
    </div>
    <div class="purchase-info mt-3 pt-3 border-t border-slate-700 flex items-center justify-between">
      <span class="price text-emerald-400 font-mono font-bold">$22.00</span>
      <span class="stock text-xs bg-emerald-900/40 text-emerald-300 px-2 py-0.5 rounded">In Stock</span>
    </div>
    <a href="/books/scripting-automation" class="btn-details mt-3 text-center bg-indigo-600 hover:bg-indigo-700 text-white text-xs py-1.5 rounded transition">View Book</a>
  </div>
</div>`,
    parsedDOM: {
      tag: "div",
      classes: ["books-container", "grid", "grid-cols-1", "md:grid-cols-3", "gap-6", "p-4"],
      children: [
        {
          tag: "div",
          classes: ["book-card", "p-4", "border", "bg-slate-800", "rounded-lg"],
          children: [
            {
              tag: "div",
              classes: ["thumbnail"],
              children: [{ tag: "img", attributes: { src: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300", alt: "Learning Python" } }]
            },
            {
              tag: "div",
              classes: ["book-info"],
              children: [
                { tag: "h3", classes: ["title"], text: "Learning Python" },
                { tag: "p", classes: ["author"], text: "by Mark Lutz" },
                { tag: "div", classes: ["rating-stars"], text: "⭐⭐⭐⭐☆ (4.5)" }
              ]
            },
            {
              tag: "div",
              classes: ["purchase-info"],
              children: [
                { tag: "span", classes: ["price"], text: "$34.99" },
                { tag: "span", classes: ["stock"], text: "In Stock" }
              ]
            },
            { tag: "a", classes: ["btn-details"], attributes: { href: "/books/learning-python" }, text: "View Book" }
          ]
        },
        {
          tag: "div",
          classes: ["book-card", "p-4", "border", "bg-slate-800", "rounded-lg"],
          children: [
            {
              tag: "div",
              classes: ["thumbnail"],
              children: [{ tag: "img", attributes: { src: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300", alt: "Beautiful Soup guide" } }]
            },
            {
              tag: "div",
              classes: ["book-info"],
              children: [
                { tag: "h3", classes: ["title"], text: "Web Scraping Mastery" },
                { tag: "p", classes: ["author"], text: "by Sarah Holmes" },
                { tag: "div", classes: ["rating-stars"], text: "⭐⭐⭐⭐⭐ (5.0)" }
              ]
            },
            {
              tag: "div",
              classes: ["purchase-info"],
              children: [
                { tag: "span", classes: ["price"], text: "$19.50" },
                { tag: "span", classes: ["stock"], text: "Out of Stock" }
              ]
            },
            { tag: "a", classes: ["btn-details"], attributes: { href: "/books/web-scraping-mastery" }, text: "View Book" }
          ]
        },
        {
          tag: "div",
          classes: ["book-card", "p-4", "border", "bg-slate-800", "rounded-lg"],
          children: [
            {
              tag: "div",
              classes: ["thumbnail"],
              children: [{ tag: "img", attributes: { src: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300", alt: "Anarchist Cookbook" } }]
            },
            {
              tag: "div",
              classes: ["book-info"],
              children: [
                { tag: "h3", classes: ["title"], text: "Scripting Automation" },
                { tag: "p", classes: ["author"], text: "by John Doe" },
                { tag: "div", classes: ["rating-stars"], text: "⭐⭐⭐☆☆ (3.0)" }
              ]
            },
            {
              tag: "div",
              classes: ["purchase-info"],
              children: [
                { tag: "span", classes: ["price"], text: "$22.00" },
                { tag: "span", classes: ["stock"], text: "In Stock" }
              ]
            },
            { tag: "a", classes: ["btn-details"], attributes: { href: "/books/scripting-automation" }, text: "View Book" }
          ]
        }
      ]
    },
    defaultSchema: [
      { id: 'c1', name: 'Title', selector: '.book-card .title', extractAttr: 'text', description: 'The title of the volume' },
      { id: 'c2', name: 'Author', selector: '.book-card .author', extractAttr: 'text', description: 'Author names' },
      { id: 'c3', name: 'Price', selector: '.book-card .price', extractAttr: 'text', description: 'Retail values' },
      { id: 'c4', name: 'Availability', selector: '.book-card .stock', extractAttr: 'text', description: 'Stock markers' },
      { id: 'c5', name: 'Details Link', selector: '.book-card a.btn-details', extractAttr: 'href', description: 'Relative path to profile content' }
    ],
    sampleData: [
      { Title: 'Learning Python', Author: 'by Mark Lutz', Price: '$34.99', Availability: 'In Stock', 'Details Link': '/books/learning-python' },
      { Title: 'Web Scraping Mastery', Author: 'by Sarah Holmes', Price: '$19.50', Availability: 'Out of Stock', 'Details Link': '/books/web-scraping-mastery' },
      { Title: 'Scripting Automation', Author: 'by John Doe', Price: '$22.00', Availability: 'In Stock', 'Details Link': '/books/scripting-automation' }
    ]
  },
  {
    id: 't2',
    name: 'TechPulse News Feed (Aggregator Portal)',
    category: 'News',
    url: 'https://techpulse-aggregate-mock.net',
    description: 'A tech community index listing hot stories, click counts, authors, tag tags, and engagement comments counts.',
    html: `<div class="news-feed bg-slate-900 rounded-xl p-5 divide-y divide-slate-700">
  <article class="news-item py-4 flex flex-col md:flex-row justify-between items-start gap-4">
    <div class="news-content flex-1">
      <span class="category-tag text-xs font-bold text-amber-500 bg-amber-950/40 px-2 py-0.5 rounded">AI & ROBOTICS</span>
      <h2 class="title text-lg font-bold text-slate-100 hover:text-indigo-400 transition mt-1.5">
        <a href="/news/ai-ethics-un" class="story-link">UN Approves Global AI Governance Framework Pact</a>
      </h2>
      <p class="summary text-sm text-slate-300 mt-1 lines-clamp-2">The blueprint seeks code transparency mandates and security guardrails across sovereign platforms.</p>
      <div class="meta text-xs text-slate-400 mt-2 flex items-center gap-3">
        <span class="user font-medium">@chief_ethics</span>
        <span class="time">3 hours ago</span>
      </div>
    </div>
    <div class="metrics flex items-center md:flex-col gap-4 text-xs font-mono border-l border-slate-700 pl-4">
      <div class="upvotes text-emerald-400">🔥 142 points</div>
      <div class="comment-count text-slate-400 font-sans cursor-pointer hover:text-indigo-400">💬 37 comments</div>
    </div>
  </article>

  <article class="news-item py-4 flex flex-col md:flex-row justify-between items-start gap-4">
    <div class="news-content flex-1">
      <span class="category-tag text-xs font-bold text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded">DEV-OPS</span>
      <h2 class="title text-lg font-bold text-slate-100 hover:text-indigo-400 transition mt-1.5">
        <a href="/news/node-is-faster" class="story-link">Node.js Native Typescript Stripping Ships in Core v22</a>
      </h2>
      <p class="summary text-sm text-slate-300 mt-1 lines-clamp-2">Developers can now boot TS raw server files without transpiling pipelines or third-party wrappers.</p>
      <div class="meta text-xs text-slate-400 mt-2 flex items-center gap-3">
        <span class="user font-medium">@ecma_jason</span>
        <span class="time">5 hours ago</span>
      </div>
    </div>
    <div class="metrics flex items-center md:flex-col gap-4 text-xs font-mono border-l border-slate-700 pl-4">
      <div class="upvotes text-emerald-400">🔥 280 points</div>
      <div class="comment-count text-slate-400 font-sans cursor-pointer hover:text-indigo-400">💬 81 comments</div>
    </div>
  </article>

  <article class="news-item py-4 flex flex-col md:flex-row justify-between items-start gap-4">
    <div class="news-content flex-1">
      <span class="category-tag text-xs font-bold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded">HARDWARE</span>
      <h2 class="title text-lg font-bold text-slate-100 hover:text-indigo-400 transition mt-1.5">
        <a href="/news/quantum-superconducting" class="story-link">Superconducting Quantum Processor Achieves 1000 Qubits</a>
      </h2>
      <p class="summary text-sm text-slate-300 mt-1 lines-clamp-2">Experimental hardware successfully executes complex error correction simulations in record time frames.</p>
      <div class="meta text-xs text-slate-400 mt-2 flex items-center gap-3">
        <span class="user font-medium">@quantum_phys</span>
        <span class="time">1 day ago</span>
      </div>
    </div>
    <div class="metrics flex items-center md:flex-col gap-4 text-xs font-mono border-l border-slate-700 pl-4">
      <div class="upvotes text-emerald-400">🔥 98 points</div>
      <div class="comment-count text-slate-400 font-sans cursor-pointer hover:text-indigo-400">💬 14 comments</div>
    </div>
  </article>
</div>`,
    parsedDOM: {
      tag: "div",
      classes: ["news-feed", "bg-slate-900", "p-5", "divide-y"],
      children: [
        {
          tag: "article",
          classes: ["news-item", "py-4"],
          children: [
            {
              tag: "div",
              classes: ["news-content"],
              children: [
                { tag: "span", classes: ["category-tag"], text: "AI & ROBOTICS" },
                { tag: "h2", classes: ["title"], children: [{ tag: "a", classes: ["story-link"], attributes: { href: "/news/ai-ethics-un" }, text: "UN Approves Global AI Governance Framework Pact" }] },
                { tag: "p", classes: ["summary"], text: "The blueprint seeks code transparency mandates and security guardrails across sovereign platforms." },
                { tag: "div", classes: ["meta"], children: [{ tag: "span", classes: ["user"], text: "@chief_ethics" }, { tag: "span", classes: ["time"], text: "3 hours ago" }] }
              ]
            },
            {
              tag: "div",
              classes: ["metrics"],
              children: [
                { tag: "div", classes: ["upvotes"], text: "🔥 142 points" },
                { tag: "div", classes: ["comment-count"], text: "💬 37 comments" }
              ]
            }
          ]
        },
        {
          tag: "article",
          classes: ["news-item", "py-4"],
          children: [
            {
              tag: "div",
              classes: ["news-content"],
              children: [
                { tag: "span", classes: ["category-tag"], text: "DEV-OPS" },
                { tag: "h2", classes: ["title"], children: [{ tag: "a", classes: ["story-link"], attributes: { href: "/news/node-is-faster" }, text: "Node.js Native Typescript Stripping Ships in Core v22" }] },
                { tag: "p", classes: ["summary"], text: "Developers can now boot TS raw server files without transpiling pipelines or third-party wrappers." },
                { tag: "div", classes: ["meta"], children: [{ tag: "span", classes: ["user"], text: "@ecma_jason" }, { tag: "span", classes: ["time"], text: "5 hours ago" }] }
              ]
            },
            {
              tag: "div",
              classes: ["metrics"],
              children: [
                { tag: "div", classes: ["upvotes"], text: "🔥 280 points" },
                { tag: "div", classes: ["comment-count"], text: "💬 81 comments" }
              ]
            }
          ]
        },
        {
          tag: "article",
          classes: ["news-item", "py-4"],
          children: [
            {
              tag: "div",
              classes: ["news-content"],
              children: [
                { tag: "span", classes: ["category-tag"], text: "HARDWARE" },
                { tag: "h2", classes: ["title"], children: [{ tag: "a", classes: ["story-link"], attributes: { href: "/news/quantum-superconducting" }, text: "Superconducting Quantum Processor Achieves 1000 Qubits" }] },
                { tag: "p", classes: ["summary"], text: "Experimental hardware successfully executes complex error correction simulations in record time frames." },
                { tag: "div", classes: ["meta"], children: [{ tag: "span", classes: ["user"], text: "@quantum_phys" }, { tag: "span", classes: ["time"], text: "1 day ago" }] }
              ]
            },
            {
              tag: "div",
              classes: ["metrics"],
              children: [
                { tag: "div", classes: ["upvotes"], text: "🔥 98 points" },
                { tag: "div", classes: ["comment-count"], text: "💬 14 comments" }
              ]
            }
          ]
        }
      ]
    },
    defaultSchema: [
      { id: 'n1', name: 'Headline', selector: '.news-item .story-link', extractAttr: 'text', description: 'Heading of news items' },
      { id: 'n2', name: 'Topic', selector: '.news-item .category-tag', extractAttr: 'text', description: 'Article subjects category' },
      { id: 'n3', name: 'Link URL', selector: '.news-item .story-link', extractAttr: 'href', description: 'Detail pages path URL' },
      { id: 'n4', name: 'Points', selector: '.news-item .upvotes', extractAttr: 'text', description: 'Vote scores counting' },
      { id: 'n5', name: 'Comments', selector: '.news-item .comment-count', extractAttr: 'text', description: 'Discussion thread quantities' }
    ],
    sampleData: [
      { Headline: 'UN Approves Global AI Governance Framework Pact', Topic: 'AI & ROBOTICS', 'Link URL': '/news/ai-ethics-un', Points: '🔥 142 points', Comments: '💬 37 comments' },
      { Headline: 'Node.js Native Typescript Stripping Ships in Core v22', Topic: 'DEV-OPS', 'Link URL': '/news/node-is-faster', Points: '🔥 280 points', Comments: '💬 81 comments' },
      { Headline: 'Superconducting Quantum Processor Achieves 1000 Qubits', Topic: 'HARDWARE', 'Link URL': '/news/quantum-superconducting', Points: '🔥 98 points', Comments: '💬 14 comments' }
    ]
  },
  {
    id: 't3',
    name: 'CryptoRadar Dashboard (Finance Table)',
    category: 'Finance',
    url: 'https://crypto-radar-sim.org',
    description: 'A dashboard tabular data matrix detailing assets tickers, valuations, daily price deviations, and global transactions volume caps.',
    html: `<div class="crypto-card bg-slate-900 rounded-xl p-5 border border-slate-700">
  <div class="header-band flex items-center justify-between mb-4 border-b border-slate-700 pb-3">
    <h3 class="title text-md font-bold text-slate-100 flex items-center gap-2">🟢 Network Live Tick Rates</h3>
    <span class="refresh text-xs text-indigo-400 font-mono">Synced: Just Now</span>
  </div>
  <table class="w-full text-left text-sm border-collapse">
    <thead>
      <tr class="text-xs text-slate-400 uppercase border-b border-slate-700 font-semibold font-mono">
        <th class="py-3 px-2">Asset</th>
        <th class="py-3 px-2">Ticker</th>
        <th class="py-3 px-2">Price</th>
        <th class="py-3 px-2">24h delta</th>
        <th class="py-3 px-2">Volume</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-800">
      <tr class="asset-row hover:bg-slate-800/40 transition">
        <td class="name font-semibold text-slate-100 py-3.5 px-2">Bitcoin</td>
        <td class="symbol text-slate-400 font-mono text-xs py-3.5 px-2">BTC</td>
        <td class="price text-slate-100 font-mono py-3.5 px-2">$67,450.00</td>
        <td class="delta text-emerald-400 font-mono py-3.5 px-2 font-medium">+3.42%</td>
        <td class="volume text-slate-300 font-mono py-3.5 px-2 text-xs">$32.4B</td>
      </tr>
      <tr class="asset-row hover:bg-slate-800/40 transition">
        <td class="name font-semibold text-slate-100 py-3.5 px-2">Ethereum</td>
        <td class="symbol text-slate-400 font-mono text-xs py-3.5 px-2">ETH</td>
        <td class="price text-slate-100 font-mono py-3.5 px-2">$3,520.50</td>
        <td class="delta text-rose-400 font-mono py-3.5 px-2 font-medium">-1.15%</td>
        <td class="volume text-slate-300 font-mono py-3.5 px-2 text-xs">$18.9B</td>
      </tr>
      <tr class="asset-row hover:bg-slate-800/40 transition">
        <td class="name font-semibold text-slate-100 py-3.5 px-2">Solana</td>
        <td class="symbol text-slate-400 font-mono text-xs py-3.5 px-2">SOL</td>
        <td class="price text-slate-100 font-mono py-3.5 px-2">$145.10</td>
        <td class="delta text-emerald-400 font-mono py-3.5 px-2 font-medium">+8.70%</td>
        <td class="volume text-slate-300 font-mono py-3.5 px-2 text-xs">$4.1B</td>
      </tr>
    </tbody>
  </table>
</div>`,
    parsedDOM: {
      tag: "div",
      classes: ["crypto-card", "bg-slate-900", "p-5"],
      children: [
        {
          tag: "table",
          classes: ["w-full", "text-left"],
          children: [
            {
              tag: "tbody",
              children: [
                {
                  tag: "tr",
                  classes: ["asset-row"],
                  children: [
                    { tag: "td", classes: ["name"], text: "Bitcoin" },
                    { tag: "td", classes: ["symbol"], text: "BTC" },
                    { tag: "td", classes: ["price"], text: "$67,450.00" },
                    { tag: "td", classes: ["delta"], text: "+3.42%" },
                    { tag: "td", classes: ["volume"], text: "$32.4B" }
                  ]
                },
                {
                  tag: "tr",
                  classes: ["asset-row"],
                  children: [
                    { tag: "td", classes: ["name"], text: "Ethereum" },
                    { tag: "td", classes: ["symbol"], text: "ETH" },
                    { tag: "td", classes: ["price"], text: "$3,520.50" },
                    { tag: "td", classes: ["delta"], text: "-1.15%" },
                    { tag: "td", classes: ["volume"], text: "$18.9B" }
                  ]
                },
                {
                  tag: "tr",
                  classes: ["asset-row"],
                  children: [
                    { tag: "td", classes: ["name"], text: "Solana" },
                    { tag: "td", classes: ["symbol"], text: "SOL" },
                    { tag: "td", classes: ["price"], text: "$145.10" },
                    { tag: "td", classes: ["delta"], text: "+8.70%" },
                    { tag: "td", classes: ["volume"], text: "$4.1B" }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    defaultSchema: [
      { id: 'f1', name: 'Name', selector: '.asset-row .name', extractAttr: 'text', description: 'Full asset protocol name' },
      { id: 'f2', name: 'Ticker', selector: '.asset-row .symbol', extractAttr: 'text', description: 'Universal ledger symbol key' },
      { id: 'f3', name: 'Rate Val', selector: '.asset-row .price', extractAttr: 'text', description: 'USD price ticker' },
      { id: 'f4', name: '24h Change', selector: '.asset-row .delta', extractAttr: 'text', description: 'Percentage growth indicators' },
      { id: 'f5', name: 'Trade Volume', selector: '.asset-row .volume', extractAttr: 'text', description: 'Total trades capital depth tag' }
    ],
    sampleData: [
      { Name: 'Bitcoin', Ticker: 'BTC', 'Rate Val': '$67,450.00', '24h Change': '+3.42%', 'Trade Volume': '$32.4B' },
      { Name: 'Ethereum', Ticker: 'ETH', 'Rate Val': '$3,520.50', '24h Change': '-1.15%', 'Trade Volume': '$18.9B' },
      { Name: 'Solana', Ticker: 'SOL', 'Rate Val': '$145.10', '24h Change': '+8.70%', 'Trade Volume': '$4.1B' }
    ]
  }
];
