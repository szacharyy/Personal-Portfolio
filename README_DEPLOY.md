# Deployment Guide

To successfully publish your project, follow these steps:

## 1. Environment Variables (CRITICAL)
Your project relies on Supabase. For the production site to work, you MUST add these variables in your deployment platform (Vercel, GitHub Actions, etc.):

- `VITE_SUPABASE_URL`: (Copy from your local `.env`)
- `VITE_SUPABASE_ANON_KEY`: (Copy from your local `.env`)

### How to add in Vercel:
1. Go to your Project Settings.
2. Click on **Environment Variables**.
3. Add the two variables above.
4. Redeploy your project.

## 2. Vercel Configuration
I have added a `vercel.json` file. This is necessary for **Single Page Applications (SPAs)** like yours. It ensures that when you refresh a page (like `/portfolio`), it doesn't give a 404 error.

## 3. Vite Build Command
The build command in `package.json` is `tsc -b && vite build`. 
If you encounter build errors on Vercel, it might be due to strict TypeScript checks. I have verified it works locally on Node 24. If Vercel uses Node 18 or 20 and it fails, you may need to update the Node version in Vercel settings to match your local environment (Node 24).

## 4. GitHub Pages (Optional)
If you are using GitHub Pages and your site is NOT at a root domain (e.g., `user.github.io/repo/`), the `base: './'` in `vite.config.ts` will ensure your assets load correctly.
