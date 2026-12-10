import fs from 'node:fs';
import path from 'node:path';
import type { BlogPost, BlogPostSummary, MdxBlock, TocItem } from './blog-types';

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: raw };
  }

  const frontmatterBlock = match[1] ?? '';
  const body = match[2] ?? '';
  const data: Record<string, string> = {};

  for (const line of frontmatterBlock.split(/\r?\n/)) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    const key = line.slice(0, colonIndex).trim();
    const value = line.slice(colonIndex + 1).trim();
    if (key) {
      data[key] = value.replace(/^["']|["']$/g, '');
    }
  }

  return { data, body };
}

function estimateReadingTime(text: string, locale: 'ar' | 'en'): number {
  const cleanText = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*`[\]()-]/g, ' ')
    .trim();
  const words = cleanText ? cleanText.split(/\s+/).length : 0;
  const wordsPerMinute = locale === 'ar' ? 175 : 200;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

function parseMdxBody(body: string): { blocks: MdxBlock[]; toc: TocItem[] } {
  const lines = body.split(/\r?\n/);
  const blocks: MdxBlock[] = [];
  const toc: TocItem[] = [];

  let paragraphBuffer: string[] = [];
  let listBuffer: string[] = [];
  let headingCount = 0;

  function flushParagraph() {
    if (paragraphBuffer.length > 0) {
      blocks.push({
        type: 'paragraph',
        text: paragraphBuffer.join(' ').trim(),
      });
      paragraphBuffer = [];
    }
  }

  function flushList() {
    if (listBuffer.length > 0) {
      blocks.push({ type: 'list', items: [...listBuffer] });
      listBuffer = [];
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line === '<EstimatorCallout />') {
      flushParagraph();
      flushList();
      blocks.push({ type: 'callout', name: 'EstimatorCallout' });
      continue;
    }

    if (line.startsWith('### ')) {
      flushParagraph();
      flushList();
      const text = line.slice(4).trim();
      const id = `section-${headingCount++}`;
      toc.push({ id, level: 3, text });
      blocks.push({ type: 'heading', level: 3, id, text });
      continue;
    }

    if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      const text = line.slice(3).trim();
      const id = `section-${headingCount++}`;
      toc.push({ id, level: 2, text });
      blocks.push({ type: 'heading', level: 2, id, text });
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      flushParagraph();
      listBuffer.push(line.slice(2).trim());
      continue;
    }

    flushList();
    paragraphBuffer.push(line);
  }

  flushParagraph();
  flushList();

  return { blocks, toc };
}

function readPostFile(filename: string): BlogPost {
  const slug = filename.replace(/\.mdx$/, '');
  const fullPath = path.join(BLOG_DIR, filename);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data, body } = parseFrontmatter(raw);

  const locale = data.locale === 'en' ? 'en' : 'ar';
  const tags = (data.tags ?? '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  const { blocks, toc } = parseMdxBody(body);

  return {
    slug,
    title: data.title ?? slug,
    excerpt: data.excerpt ?? '',
    date: data.date ?? '2026-01-01',
    locale,
    category: data.category ?? '',
    tags,
    readingTimeMinutes: estimateReadingTime(body, locale),
    toc,
    blocks,
  };
}

export function getAllPosts(): BlogPostSummary[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.mdx'));

  return files
    .map((file) => {
      const post = readPostFile(file);
      return {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        date: post.date,
        locale: post.locale,
        category: post.category,
        tags: post.tags,
        readingTimeMinutes: post.readingTimeMinutes,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filename = `${slug}.mdx`;
  const fullPath = path.join(BLOG_DIR, filename);
  if (!fs.existsSync(fullPath)) return null;
  return readPostFile(filename);
}

export function getRelatedPosts(
  currentSlug: string,
  tags: string[],
  limit = 2
): BlogPostSummary[] {
  const all = getAllPosts().filter((post) => post.slug !== currentSlug);
  const tagSet = new Set(tags);

  return all
    .map((post) => ({
      post,
      score: post.tags.filter((tag) => tagSet.has(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.post);
}