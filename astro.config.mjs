// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: "https://portfolio-seven-puce-c6nemgxc8p.vercel.app",
  vite: {
    plugins: [tailwindcss()],
  },
});
