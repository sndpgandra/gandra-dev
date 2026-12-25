import { getCollection, type CollectionEntry } from 'astro:content';

export type SectionKey = 'architecture' | 'data-insights' | 'scripts';

export type AnyEntry =
  | CollectionEntry<'architecture'>
  | CollectionEntry<'data-insights'>
  | CollectionEntry<'scripts'>;

export interface IndexedItem {
  section: SectionKey;
  slug: string;
  title: string;
  description: string;
  href: string;
  pubDate: string;
  tags: string[];
  language?: string;
  sample?: boolean;
}

export function isVisible(draft?: boolean): boolean {
  return import.meta.env.PROD ? !draft : true;
}

export async function getArchitecturePosts() {
  const posts = await getCollection('architecture', ({ data }) => isVisible(data.draft));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getDataInsightsPosts() {
  const posts = await getCollection('data-insights', ({ data }) => isVisible(data.draft));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getScriptPosts() {
  const posts = await getCollection('scripts', ({ data }) => isVisible(data.draft));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getAllIndexedItems(): Promise<IndexedItem[]> {
  const [arch, data, scripts] = await Promise.all([
    getArchitecturePosts(),
    getDataInsightsPosts(),
    getScriptPosts(),
  ]);

  const mapItem = (
    section: SectionKey,
    entry: AnyEntry,
    language?: string
  ): IndexedItem => ({
    section,
    slug: entry.id,
    title: entry.data.title,
    description: entry.data.description,
    href: `/${section}/${entry.id}`,
    pubDate: formatIsoDate(entry.data.pubDate),
    tags: entry.data.tags,
    language,
    sample: entry.data.sample,
  });

  const all: IndexedItem[] = [
    ...arch.map((e) => mapItem('architecture', e)),
    ...data.map((e) => mapItem('data-insights', e)),
    ...scripts.map((e) => mapItem('scripts', e, e.data.language)),
  ];

  return all.sort((a, b) => (a.pubDate < b.pubDate ? 1 : -1));
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatReadableDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  });
}

export function estimateReadingTime(body: string | undefined): string {
  if (!body) return '2 min read';
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*_`>\[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 210));
  return `${minutes} min read`;
}
