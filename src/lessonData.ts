import { ScrapingLesson, QuizQuestion } from './types';

export const scrapingLessons: ScrapingLesson[] = [
  {
    id: 'l1',
    title: 'HTML Structure & The DOM Tree',
    duration: '5 min',
    category: 'HTML & CSS',
    shortDesc: 'Understand how browsers build web pages and how to navigate the nested nodes.',
    contentMarkdown: `### The Document Object Model (DOM)
Web pages are dynamic, multi-layered documents modeled as a tree of nested tags called the **DOM (Document Object Model)**. Web scrapers read this tree to locate and extract structured text, hyperlinks, and media.

#### HTML Elements & Nesting
Think of HTML nested tags like a family tree or Russian nesting dolls:
\`\`\`html
<div class="product-card">
  <h3 id="headline">Python 101</h3>
  <p class="price">$29.99</p>  
  <a href="/books/1">Details</a>
</div>
\`\`\`

Here is how nodes are related in this structure:
- **Parent**: The \`<div class="product-card">\` is the parent of \`<h3>\`, \`<p>\`, and \`<a>\`.
- **Children**: Nesting elements within another tag makes them children. The \`<h3>\`, \`<p>\`, and \`<a>\` are children of the \`<div>\`.
- **Siblings**: Elements on the same hierarchy depth level. \`<h3>\`, \`<p>\`, and \`<a>\` are siblings sharing the same parent.

#### Why Children Navigation Matters
Sometimes tags do not have descriptive class names or tags. In those situations, you have to navigate from a distinct parent container down to the target child or loop over siblings to extract tabular information accurately.`
  },
  {
    id: 'l2',
    title: 'CSS Selectors Masterclass',
    duration: '8 min',
    category: 'HTML & CSS',
    shortDesc: 'Master finding elements using IDs, classes, multi-attributes, and child combinators.',
    contentMarkdown: `### Selecting Elements with Precision
**CSS Selectors** are patterns used to select elements for styling—and they are the primary pattern language utilized by web scraping libraries like BeautifulSoup or Scrapy to slice data.

#### Core Selectors Syntax Reference
- **Tag Selector**: Target tags by type.
  - *Example*: \`p\` selects all paragraph elements.
- **Class Selector**: Target tags using custom CSS Classes. Prefixed with a dot (\`.\`).
  - *Example*: \`product-title\` is selected using \`.product-title\`.
- **ID Selector**: Target isolated tags using a unique Identifier scope. Prefixed with a pound sign (\`#\`).
  - *Example*: \`#headline\` selects the tag having \`id="headline"\`.
- **Attribute Selector**: Target values matching custom HTML attributes. Enclosed in brackets (\`[attr="value"]\`).
  - *Example*: \`a[href*="/books/"]\` targets anchor tags containing "/books/" inside their href URL.

#### Advanced Hierarchical Combinators
- **Descendant Combinator (\`space\`):** Seeks descendants at *any* nested depth levels.
  - *Example*: \`.product-card a\` selects all link elements nested anywhere inside elements with the class \`.product-card\`.
- **Direct Child Combinator (\`>\`):** Seeks children exactly *one* level below the parent (immediate child).
  - *Example*: \`.product-card > p\` selects only paragraphs directly under \`.product-card\`.
- **Sibling Combinator (\`+\`):** Targets the immediate next sibling element.
  - *Example*: \`h3 + p\` selects the first paragraph that comes immediately after an \`h3\` header.`
  },
  {
    id: 'l3',
    title: 'Data Extraction with Python BeautifulSoup',
    duration: '10 min',
    category: 'Python Libraries',
    shortDesc: 'Learn to orchestrate crawlers, parsing HTML elements, and pulling attributes.',
    contentMarkdown: `### The Python Scraping Standard: BeautifulSoup
**BeautifulSoup** is a beginner-friendly Python library for parsing HTML documents. It loads the text stream and constructs an navigable pythonic tree structure.

#### Key Methods & Patterns
1. **Initializing BeautifulSoup**:
\`\`\`python
import requests
from bs4 import BeautifulSoup

url = "https://example.com/books"
response = requests.get(url)
soup = BeautifulSoup(response.content, "html.parser")
\`\`\`

2. **Finding Singular Elements (\`find\`):**
Returns the first element matching criteria.
\`\`\`python
# Get title text
headline = soup.find("h3", id="headline").text.strip()
print(headline) # Output: Python 101
\`\`\`

3. **Finding All Elements (\`find_all\`):**
Returns a list of all elements matching the selector block. Useful for looping over card listings.
\`\`\`python
books = soup.find_all("div", class_="product-card")
for book in books:
    title = book.find("h3").text.strip()
    price_element = book.find("p", class_="price")
    price = price_element.text.strip() if price_element else "N/A"
    link = book.find("a")["href"]
    print(f"Book: {title} | Price: {price} | URL: {link}")
\`\`\``
  },
  {
    id: 'l4',
    title: 'High-Performance Scraping with Scrapy',
    duration: '12 min',
    category: 'Python Libraries',
    shortDesc: 'A deep-dive into standard Scrapy Spiders, concurrency pipelines, and CSS yields.',
    contentMarkdown: `### Production-Scale Crawling with Scrapy
While BeautifulSoup is simple for quick scripts, **Scrapy** is a full-featured, high-performance application framework. It processes requests asynchronously via twisted engines, handles cookies automatically, and structures extraction pipelines.

#### Skeleton of a Scrapy Spider
In Scrapy, you write **Spiders**—classes that define starting URLs and parse logic.
\`\`\`python
import scrapy

class BooksSpider(scrapy.Spider):
    name = "books_spider"
    start_urls = ["https://books-example.com"]

    def parse(self, response):
        # response.css() returns selectors which we can loop over
        for book in response.css("div.product-card"):
            yield {
                "title": book.css("h3::text").get(),
                "price": book.css("p.price::text").get(),
                "link": book.css("a::attr(href)").get(),
            }

        # Follow pagination link seamlessly
        next_page = response.css("a.next-page::attr(href)").get()
        if next_page is not None:
            yield response.follow(next_page, callback=self.parse)
\`\`\`

#### Key Differences: bs4 vs Scrapy
- **Concurrency**: BeautifulSoup runs sequentially (unless user writes complex threading). Scrapy has built-in asynchronous engine yielding hundreds of concurrent requests.
- **Pipelines**: Scrapy has native data serialization, filters, database export pipelines, and auto-throttling structures.`
  },
  {
    id: 'l5',
    title: 'Bypassing Captchas & Dynamic Scraping',
    duration: '10 min',
    category: 'Scraping Pitfalls',
    shortDesc: 'Headers, cookies, rotation proxies, and dealing with client-side SPA JavaScript.',
    contentMarkdown: `### Navigating High-Security & Dynamic Content
Modern websites employ strategies to distinguish spiders from real human users. To scrape safely, you must simulate realistic browser behavior.

#### Headers & Simulated Identity (User-Agents)
Browsers automatically send a \`User-Agent\` header indicating their operating system and rendering engine. Default scrapers identify themselves (e.g. *"Python/requests"*), leading to direct ip bans.
*Realistic User-Agent to inject:*
\`\`\`python
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}
response = requests.get(url, headers=headers)
\`\`\`

#### Cookies, Session Keep-Alive, & Authenticated Sweeps
Sometimes a session cookie has to be persisted to scrape multi-stage dashboard workflows.
- In **BeautifulSoup**, you'll want to use \`requests.Session()\` to persist cookies across consecutive search clicks.
- In **Scrapy**, the engine preserves cookie sessions out-of-the-box.

#### Handling Single Page Apps (JS Rendering)
If a page uses React/Vue/Angular loaded via API queries post-render, standard HTML downloaders retrieves an empty skeleton with loading spinners.
1. **Direct API Reverse Engineering (Best Method):** Open your browser's Developer Tools network inspect track, locate direct JSON backend fetch API end-points, and query the JSON feed directly!
2. **Dynamic Browsers:** Use headless frameworks like Selenium, Playwright, or Puppeteer which boot a real Chromium browser behind the scenes, evaluate JavaScript, and yield populated DOM.`
  },
  {
    id: 'l6',
    title: 'Selecting Automated Scraping Tools',
    duration: '6 min',
    category: 'No-Code Tools',
    shortDesc: 'A comparative overview of automated scrapers like Octoparse, ParseHub & Scrapy.',
    contentMarkdown: `### When to Choose No-Code/Visual Scraping Tools
If writing Python scripts isn't practical or you need instant data collection, automated visual extraction engines like **Octoparse** or **ParseHub** offer an excellent approach.

#### What are Octoparse & ParseHub?
These are point-and-click desktop applications. You simply load a URL inside their custom integrated browser tab and click on the elements you wish to extract.
- **Pattern Learning**: Clicking the first and second headlines allows the visual parser to detect matching classes and auto-select all remaining articles on the screen.
- **Auto-Pagination**: You designate the "Next Page" button as a navigation loop trigger, causing the visual crawler to click and loop through multiple tables.
- **Dynamic Scrolls**: They configure scroll loops to pull infinite dynamic content.

#### Web Parser Selection Matrix
| Requirement | Python BeautifulSoup | Scrapy Framework | Octoparse / ParseHub |
| :--- | :--- | :--- | :--- |
| **Experience Needed** | Elementary Python | Moderate Python | Point and Click |
| **Best suited for** | Small sites, single pages | Mass web archives, complex Spiders | Dynamic websites, quick prototypes |
| **Speed / Concurrency** | Slow (synchronous) | Extreme (asynchronous) | Medium (visual runtime) |
| **Custom workflows** | Easy programmatic control | Infinite scaling pipeline config | Built-in click loops and scroll loops |`
  }
];

export const challengeQuizzes: QuizQuestion[] = [
  {
    id: 'q1',
    title: 'Level 1: Selecting Simple Headlines',
    module: 'CSS Selectors',
    difficulty: 'Beginner',
    scenario: 'You are scraping a minimal online news archive. You want to extract the underlying text representing the main article block heading.',
    htmlCode: `<div class="news-post">
  <h2 class="title" id="main-story">AI Reaches New Heights</h2>
  <span class="author">Alice Smith</span>
</div>`,
    questionText: 'Select the CSS pattern that targets only the headline header tag containing title and id inside this page snippet.',
    options: [
      'div > .author',
      '.news-post #main-story',
      '.news-post .author',
      '#news-post .title'
    ],
    correctOptionIndex: 1,
    hint: 'Combine parent class or check the element identifier prefix. ID values are targeted using #.',
    explanation: 'Both `.news-post #main-story` and `#main-story` or `.title` uniquely find the header. `.news-post #main-story` specifically traverses from the news parent straight to the ID nested child element.'
  },
  {
    id: 'q2',
    title: 'Level 2: Extracting Dynamic Product Prices',
    module: 'CSS Selectors',
    difficulty: 'Intermediate',
    scenario: 'You are extracting sales listings from an e-commerce catalog template. You notice that old original prices are struck out, and discount sale prices are dynamic.',
    htmlCode: `<div class="product-tile special-deal">
  <span class="brand">Nova</span>
  <div class="pricing-info">
    <span class="price original">$49.99</span>
    <span class="price current-sale">$24.99</span>
  </div>
</div>`,
    questionText: 'Which class selector should you configure specifically to extract the actual active discounted sale price (not the original price)?',
    options: [
      '.pricing-info .price.original',
      '.product-tile .price',
      '.pricing-info .current-sale',
      'div.product-tile .brand'
    ],
    correctOptionIndex: 2,
    hint: 'Look for the class attribute indicating the active current-sale status nested inside the pricing elements block.',
    explanation: '`.pricing-info .current-sale` specifically targets the elements containing the current sale price ($24.99) while ignoring the original price ($49.99).'
  },
  {
    id: 'q3',
    title: 'Level 3: Scraping Deep Link URLs',
    module: 'HTML Structure',
    difficulty: 'Intermediate',
    scenario: 'You want to follow the profile pages of specific blog writers. You need to target the links leading specifically to their bio cards.',
    htmlCode: `<div class="card-item shadow">
  <img src="avatar.jpg" class="profile" />
  <div class="content">
    <p class="description">Experienced full-stack scraper enthusiast.</p>
    <a href="/authors/349_david" class="link-profile">View Bio</a>
    <a href="/posts/hello-world" class="link-post">Read Post</a>
  </div>
</div>`,
    questionText: 'What is the most accurate selector pattern to query the "View Bio" profile links, while ignoring general posts links?',
    options: [
      '.card-item a.link-profile',
      '.card-item .content > a',
      'a',
      '.content a.link-post'
    ],
    correctOptionIndex: 0,
    hint: 'Filter for dynamic anchor tags matching specifically class "link-profile".',
    explanation: '`.card-item a.link-profile` targets only anchor elements decorated explicitly with class "link-profile", ensuring bio links are successfully targetable.'
  },
  {
    id: 'q4',
    title: 'Level 4: Handling Complex Table Datasets',
    module: 'Web Navigation',
    difficulty: 'Advanced',
    scenario: 'You are scraping numerical financial statistics tabular rows. You need to gather stock change rates nested in specific table cells.',
    htmlCode: `<table>
  <thead>
    <tr><th>Symbol</th><th>Price</th><th>Change</th></tr>
  </thead>
  <tbody>
    <tr class="row-even">
      <td class="symbol">GOOGL</td>
      <td class="val">$178.20</td>
      <td class="change up">+1.54%</td>
    </tr>
    <tr class="row-odd">
      <td class="symbol">AAPL</td>
      <td class="val">$189.30</td>
      <td class="change down">-0.42%</td>
    </tr>
  </tbody>
</table>`,
    questionText: 'How can you isolate and extract percentage change items that are positive (labeled with class "change up")?',
    options: [
      'table tbody td.change.up',
      'table tbody tr.row-odd td',
      'td.change',
      'table td.symbol'
    ],
    correctOptionIndex: 0,
    hint: 'Check class combinations for elements describing upward increments.',
    explanation: '`table tbody td.change.up` filters nested table rows to return only cells containing percent rate symbols flagged class "up".'
  }
];
