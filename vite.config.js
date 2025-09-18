import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Export the Vite configuration.  The `base` property will be overridden
// at build time if this project is deployed to a subpath (e.g. GitHub Pages).
export default defineConfig({
  plugins: [react()],
  // When deploying to GitHub Pages under a repository name, set
  // `base` to `/<repo>/`.  This value can be changed by editing
  // this file before running `npm run build`.
  base: '/',
});