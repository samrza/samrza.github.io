import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = await getCollection('writing');
  const paths = [
    '/', '/index.html', '/pages/blog.html', '/pages/contact.html', '/pages/now.html',
    '/pages/projects.html', '/pages/reading.html',
    ...posts.map((post) => post.data.sourceUrl),
  ];
  const urls = [...new Set(paths)].map((path) => `<url><loc>https://samrza.github.io${path}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
