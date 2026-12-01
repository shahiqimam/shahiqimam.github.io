import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'node:path';
import { allPages, renderPage, outFile } from './src/pro/render';
import { profile } from './src/content';

/**
 * Pre-renders the professional pages (/, /projects/<id>/, …) to static HTML.
 * Dev: renders on request so edits to content.ts show up on reload.
 * Build: emits one index.html per route plus sitemap.xml and robots.txt.
 */
function proPages(): Plugin {
  return {
    name: 'pro-pages',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url ?? '/').split('?')[0].split('#')[0];
        const isPage = url.endsWith('/') || url === '/404.html' || !url.split('/').pop()!.includes('.');
        // '/' is the game (index.html), served by Vite itself
        if (url === '/' || !isPage || url.startsWith('/@') || url.startsWith('/src/')) return next();
        if (url === '/world' || url === '/world/') {
          res.statusCode = 302;
          res.setHeader('Location', '/');
          return res.end();
        }
        try {
          const mod = (await server.ssrLoadModule('/src/pro/render.ts')) as typeof import('./src/pro/render');
          const page = mod.findPage(url) ?? mod.findPage('/404.html')!;
          if (!url.endsWith('/') && page.path !== '/404.html') {
            res.statusCode = 301;
            res.setHeader('Location', url + '/');
            return res.end();
          }
          const html = await server.transformIndexHtml(url, mod.renderPage(page, { css: [], js: ['/src/pro/client.ts'] }));
          res.statusCode = page.path === '/404.html' && url !== '/404.html' ? 404 : 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (e) {
          next(e);
        }
      });
    },
    generateBundle(_opts, bundle) {
      const entry = Object.values(bundle).find((c) => c.type === 'chunk' && c.isEntry && c.name === 'pro');
      if (!entry || entry.type !== 'chunk') throw new Error('pro entry chunk missing');
      const css = [...(entry.viteMetadata?.importedCss ?? [])].map((f) => '/' + f);
      const js = ['/' + entry.fileName];
      const pages = allPages();
      for (const page of pages) {
        this.emitFile({ type: 'asset', fileName: outFile(page), source: renderPage(page, { css, js }) });
      }
      const urls = ['/', ...pages.filter((p) => !p.noindex).map((p) => p.path)];
      // the game used to live at /world/: keep old links working (hash included)
      this.emitFile({
        type: 'asset',
        fileName: 'world/index.html',
        source: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${profile.site}/"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/"><script>location.replace('/' + location.hash)</script></head><body><p>The world moved to <a href="/">the home page</a>.</p></body></html>`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${profile.site}${u}</loc></url>`)
          .join('\n')}\n</urlset>\n`,
      });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${profile.site}/sitemap.xml\n` });
    },
  };
}

export default defineConfig({
  // multi-page: no SPA fallback, unknown URLs are real 404s
  appType: 'mpa',
  plugins: [proPages()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        pro: resolve(__dirname, 'src/pro/client.ts'),
      },
    },
  },
});
