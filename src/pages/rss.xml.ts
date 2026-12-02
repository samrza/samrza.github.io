import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('writing', ({ data }) => data.published)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const items = posts.map((post) => `
    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>https://samrza.github.io${post.data.sourceUrl}</link>
      <guid>https://samrza.github.io${post.data.sourceUrl}</guid>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
    </item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0"><channel><title>Sameer Raza — Writing</title><link>https://samrza.github.io/</link><description>Notes, projects, questions, and things I’m learning along the way.</description>${items}\n</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
