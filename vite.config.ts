import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `allowedHosts` stays empty on purpose: the preview hostname arrives per process
// through __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS, which Vite only merges into an array.
export default defineConfig({
  // Relative asset paths so the build works at a domain root or a sub-path.
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: [],
  },
  preview: { host: '0.0.0.0', port: 3000, strictPort: true },
});
