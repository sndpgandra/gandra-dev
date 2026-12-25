export const SITE = {
  domain: 'gandra.dev',
  url: 'https://gandra.dev',
  title: 'gandra.dev — Sandeep Gandra',
  description:
    'Sandeep Gandra — Principal Software Engineer at Walmart (Bentonville, AR). Notes on software architecture, agentic AI & MCP, Python engineering, data visualizations, and UNIX/Linux automation.',
  author: 'Sandeep Gandra',
  role: 'Principal Software Engineer',
  company: 'Walmart',
  location: 'Bentonville, AR',
  email: 'sandeep@gandra.dev',
  promptUser: 'sandeep',
  promptHost: 'gandra.dev',
  showDates: false,
  disclaimer: 'Opinions are my own and do not represent my employer.',
  links: {
    github: 'https://github.com/sndpgandra',
    medium: 'https://medium.com/@sndpgandra',
    linkedin: 'https://www.linkedin.com/in/sandeep-gandra/',
    rss: '/rss.xml',
  },
} as const;

export interface DirectoryEntry {
  permissions: string;
  name: string;
  href: string;
  kind: 'file' | 'dir';
  comment: string;
  sectionKey?: 'architecture' | 'data-insights' | 'scripts';
}

export const HOME_ENTRIES: DirectoryEntry[] = [
  {
    permissions: '-rw-r--r--',
    name: 'about.md',
    href: '/about',
    kind: 'file',
    comment: 'background, principles, projects & stack',
  },
  {
    permissions: 'drwxr-xr-x',
    name: 'architecture/',
    href: '/architecture',
    kind: 'dir',
    comment: 'system design, MCP & agentic AI notes',
    sectionKey: 'architecture',
  },
  {
    permissions: 'drwxr-xr-x',
    name: 'data-insights/',
    href: '/data-insights',
    kind: 'dir',
    comment: 'Python analysis, visualizations & write-ups',
    sectionKey: 'data-insights',
  },
  {
    permissions: 'drwxr-xr-x',
    name: 'scripts/',
    href: '/scripts',
    kind: 'dir',
    comment: 'Python, Shell & automation utilities',
    sectionKey: 'scripts',
  },
  {
    permissions: '-rw-r--r--',
    name: 'contact.txt',
    href: '/contact',
    kind: 'file',
    comment: 'sandeep@gandra.dev | github | medium | linkedin',
  },
];

export const NAV_LINKS = [
  { label: 'about', href: '/about' },
  { label: 'architecture', href: '/architecture' },
  { label: 'data-insights', href: '/data-insights' },
  { label: 'scripts', href: '/scripts' },
  { label: 'contact', href: '/contact' },
] as const;

export const FEATURED_PROJECTS = [
  {
    name: 'genai-documents',
    href: 'https://github.com/sndpgandra/genai-documents',
    stack: 'Markdown · MCP · Local LLMs',
    summary:
      'Technical architecture one-pagers and implementation plans covering SequentialThinking MCP workflows and local Llama 3.1 AI Service Center patterns.',
  },
  {
    name: 'flextrip',
    href: 'https://github.com/sndpgandra/flextrip',
    stack: 'Next.js 14 · TypeScript · Supabase · OpenRouter',
    summary:
      'Multi-generational AI travel planning PWA with age-aware recommendations, anonymous UUID sessions, and WCAG 2.1 AA accessibility.',
  },
  {
    name: 'pdf-chat-langchain',
    href: 'https://github.com/sndpgandra/pdf-chat-langchain',
    stack: 'Python · LangChain · Gemini · ChromaDB · Streamlit',
    summary:
      'Document Q&A RAG application built with LangChain, ChromaDB vector persistence, and automated local environment bootstrap scripts.',
  },
  {
    name: 'child-speech-assist',
    href: 'https://github.com/sndpgandra/child-speech-assist',
    stack: 'Next.js · TypeScript · Tailwind CSS · shadcn/ui',
    summary:
      'Mobile-first speech practice web app featuring an interactive child practice mode and a parent progress dashboard.',
  },
] as const;
