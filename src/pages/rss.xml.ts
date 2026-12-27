import { getCollection } from 'astro:content';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export async function GET({ site }: { site: URL | undefined }) {
  const siteUrl = site ?? new URL('https://bhavikostwal.github.io/');
  const entries = (await getCollection('entries'))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const items = entries.map((entry) => {
    const url = new URL(`entry/${entry.slug}/`, siteUrl).toString();
    const description = entry.data.description ?? entry.data.title;

    return `    <item>
      <title>${escapeXml(entry.data.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${escapeXml(description)}</description>
      <pubDate>${entry.data.date.toUTCString()}</pubDate>
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Bhavik Ostwal blog</title>
    <link>${escapeXml(siteUrl.toString())}</link>
    <description>Articles, notes, reading, resources, and projects by Bhavik Ostwal.</description>
    <language>en-in</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
