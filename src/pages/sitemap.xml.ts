import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = await getCollection('writing', ({ data }) => data.published);
  const paths = [
    '/',
    '/writing.html',
    '/projects.html',
    ...posts.map((post) => `/posts/${post.id.replace(/\.md$/, '')}.html`),
  ];
  const urls = paths
    .map((path) => `<url><loc>https://samrza.github.io${path}</loc></url>`)
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
