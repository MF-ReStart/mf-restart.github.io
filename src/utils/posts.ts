import { getCollection, type CollectionEntry } from 'astro:content';
import { SERIES_META, type SeriesMeta } from '@/config/site';

export type BlogPost = CollectionEntry<'posts'>;

export interface ReadingStats {
  words: number;
  minutes: number;
}

export interface CategoryStat {
  name: string;
  count: number;
}

export interface SeriesWithPosts extends SeriesMeta {
  posts: BlogPost[];
  count: number;
}

export interface SiteStats {
  postCount: number;
  seriesCount: number;
  categoryCount: number;
  totalWords: number;
  lastUpdated: Date | null;
}

/** 统计中文字数与英文单词数 */
export function countWords(content: string = ''): number {
  const cleaned = content
    .replace(/```[\s\S]*?```/g, (block) => {
      // 代码块按较轻权重折算，避免长 YAML 虚高阅读字数
      const tokens = block.match(/[a-zA-Z0-9_]+|[\u4e00-\u9fa5]/g) ?? [];
      return 'a '.repeat(Math.ceil(tokens.length * 0.35));
    })
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[([^\]]+)\]\(.*?\)/g, '$1')
    .replace(/[#>*`~\-|]/g, ' ');

  const cjk = cleaned.match(/[\u4e00-\u9fa5]/g)?.length ?? 0;
  const latin = cleaned.match(/[a-zA-Z0-9_]+/g)?.length ?? 0;
  return cjk + latin;
}

export function getReadingStats(body: string = ''): ReadingStats {
  const words = countWords(body);
  const minutes = Math.max(1, Math.ceil(words / 320));
  return { words, minutes };
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatWordCount(words: number): string {
  if (words >= 10000) {
    return `${(words / 10000).toFixed(1)} 万字`;
  }
  if (words >= 1000) {
    return `${(words / 1000).toFixed(1)}k 字`;
  }
  return `${words} 字`;
}

export function getPostUrl(post: BlogPost): string {
  return `/posts/${post.id}/`;
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => {
    const diff = b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
    if (diff !== 0) return diff;
    // 同日期时按专题序号倒序或标题排序，保证排序稳定
    if (a.data.series && a.data.series === b.data.series) {
      return (a.data.seriesOrder ?? 999) - (b.data.seriesOrder ?? 999);
    }
    return a.id.localeCompare(b.id);
  });
}

export function getCategories(posts: BlogPost[]): CategoryStat[] {
  const map = new Map<string, number>();
  for (const post of posts) {
    map.set(post.data.category, (map.get(post.data.category) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function getSeriesList(posts: BlogPost[]): SeriesWithPosts[] {
  const grouped = new Map<string, BlogPost[]>();
  for (const post of posts) {
    if (!post.data.series) continue;
    const list = grouped.get(post.data.series) ?? [];
    list.push(post);
    grouped.set(post.data.series, list);
  }

  return Array.from(grouped.entries())
    .map(([slug, items]) => {
      const meta: SeriesMeta = SERIES_META[slug] ?? {
        slug,
        name: slug,
        description: '',
        badge: slug.slice(0, 4).toUpperCase(),
        order: 99,
      };
      const sorted = [...items].sort(
        (a, b) =>
          (a.data.seriesOrder ?? 999) - (b.data.seriesOrder ?? 999) ||
          a.data.pubDate.valueOf() - b.data.pubDate.valueOf()
      );
      return {
        ...meta,
        posts: sorted,
        count: sorted.length,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getSiteStats(posts: BlogPost[]): SiteStats {
  const categories = getCategories(posts);
  const series = getSeriesList(posts);
  let totalWords = 0;
  let lastUpdated: Date | null = null;

  for (const post of posts) {
    totalWords += countWords(post.body ?? '');
    const latest = post.data.updatedDate ?? post.data.pubDate;
    if (!lastUpdated || latest > lastUpdated) {
      lastUpdated = latest;
    }
  }

  return {
    postCount: posts.length,
    seriesCount: series.length,
    categoryCount: categories.length,
    totalWords,
    lastUpdated,
  };
}

export function getArchiveGroups(posts: BlogPost[]): Array<{ year: number; posts: BlogPost[] }> {
  const map = new Map<number, BlogPost[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getFullYear();
    const list = map.get(year) ?? [];
    list.push(post);
    map.set(year, list);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, items]) => ({ year, posts: items }));
}
