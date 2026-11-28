// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL in Vercel once you have your final address (for example https://kenamesfin.com).
export default defineConfig({
  site: process.env.SITE_URL || 'https://kena-portfolio-self.vercel.app',
  trailingSlash: 'ignore',
});
