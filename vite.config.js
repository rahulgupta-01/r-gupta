import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('./src/', import.meta.url));
const pages = ['index', 'about', 'experience', 'classroom', 'contact'];

export default {
  root: source,
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(pages.map(page => [page, resolve(source, page + '.html')])),
    },
  },
};
