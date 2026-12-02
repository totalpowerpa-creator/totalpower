import site from '../content/index.js';

export const dynamic = 'force-static';

export default function sitemap() {
  return [...Object.keys(site.pages), '/services/'].map((path) => ({
    url: 'https://totalpowerpa.com' + path,
  }));
}
