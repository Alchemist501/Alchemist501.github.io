import matter from 'gray-matter';
import { Buffer } from 'buffer';

// Polyfill Buffer for the browser
if (typeof window !== 'undefined') {
  window.Buffer = window.Buffer || Buffer;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  headerImage?: string;
  tags?: string[];
  series?: string;
}

const FOLDER_SERIES_MAP: Record<string, string> = {
  aoc2026: 'Advent of Cyber 2026',
};

const DEFAULT_FOLDERS: Record<string, { coverImage?: string }> = {
  'Advent of Cyber 2026': {
    coverImage: "/images/Blogs/Aoc'2026/AOC'2026.png",
  },
};

export const getBlogs = async (): Promise<BlogPost[]> => {
  const modules = import.meta.glob('/src/blogs/**/*.md', { query: '?raw', import: 'default' });
  const blogs: BlogPost[] = [];

  for (const path in modules) {
    const content = await modules[path]();
    const { data, content: markdownContent } = matter(content as string);
    const relativeParts = path.replace('/src/blogs/', '').split('/');
    const slug = relativeParts[relativeParts.length - 1]?.replace('.md', '') || '';
    const parentFolder = relativeParts.length > 1 ? relativeParts[0] : undefined;
    const inferredSeries = parentFolder ? FOLDER_SERIES_MAP[parentFolder] || parentFolder : undefined;

    blogs.push({
      slug,
      title: data.title || 'Untitled',
      date: data.date || new Date().toISOString(),
      excerpt: data.excerpt || '',
      content: markdownContent,
      coverImage: data.coverImage,
      headerImage: data.headerImage,
      tags: data.tags || [],
      series: data.series || inferredSeries,
    });
  }

  return blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getBlogBySlug = async (slug: string): Promise<BlogPost | null> => {
  const blogs = await getBlogs();
  return blogs.find((blog) => blog.slug === slug) || null;
};

export interface BlogFolder {
  name: string;
  posts: BlogPost[];
  coverImage?: string;
}

export const groupBlogsBySeries = (blogs: BlogPost[]): BlogFolder[] => {
  const folderMap = new Map<string, BlogFolder>();

  Object.entries(DEFAULT_FOLDERS).forEach(([folderName, defaults]) => {
    folderMap.set(folderName, {
      name: folderName,
      posts: [],
      coverImage: defaults.coverImage,
    });
  });

  blogs.forEach((blog) => {
    const folderName = blog.series || 'General';
    const existing = folderMap.get(folderName);
    if (existing) {
      existing.posts.push(blog);
      if (!existing.coverImage && blog.coverImage) {
        existing.coverImage = blog.coverImage;
      }
    } else {
      folderMap.set(folderName, {
        name: folderName,
        posts: [blog],
        coverImage: blog.coverImage,
      });
    }
  });

  return Array.from(folderMap.values());
};
