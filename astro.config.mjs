// @ts-check
import { defineConfig } from 'astro/config';

// Set PUBLIC_SITE_URL in Vercel (e.g. https://yourdomain.com) for canonical URLs and sitemaps.
// https://docs.astro.build/en/reference/configuration-reference/#site
export default defineConfig({
	site: process.env.PUBLIC_SITE_URL,
});
