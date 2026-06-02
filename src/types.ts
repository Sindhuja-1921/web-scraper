export interface ColumnDefinition {
  id: string;
  name: string;
  selector: string;
  extractAttr: 'text' | 'href' | 'src' | 'class' | 'price' | 'value';
  description: string;
}

export interface WebTemplate {
  id: string;
  name: string;
  category: 'E-commerce' | 'News' | 'Weather' | 'Finance' | 'Recipes';
  url: string;
  description: string;
  html: string;
  parsedDOM: DOMNode;
  defaultSchema: ColumnDefinition[];
  sampleData: Record<string, string>[];
}

export interface DOMNode {
  tag: string;
  id?: string;
  classes?: string[];
  attributes?: Record<string, string>;
  text?: string;
  children?: DOMNode[];
}

export interface QuizQuestion {
  id: string;
  title: string;
  module: 'CSS Selectors' | 'HTML Structure' | 'Web Navigation' | 'Scraping Best Practices';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  scenario: string;
  htmlCode: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  hint: string;
  explanation: string;
}

export interface ScrapingLesson {
  id: string;
  title: string;
  duration: string;
  category: 'HTML & CSS' | 'Python Libraries' | 'Scraping Pitfalls' | 'No-Code Tools';
  shortDesc: string;
  contentMarkdown: string;
}

export interface AIResponseData {
  success: boolean;
  html?: string;
  parsedDOM?: DOMNode;
  sampleData?: Record<string, string>[];
  pythonSoup?: string;
  pythonScrapy?: string;
  message?: string;
}
