# Rahul Joshi Perikala — Portfolio

A cinematic, responsive Next.js portfolio with a React Three Fiber hero scene, glassmorphism UI, interactive tilt cards, dark/light theme, project case studies, SEO metadata and contact links.

## Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Deploy to Vercel
1. Create a GitHub repository and push this folder.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository. Keep the detected Next.js settings.
4. Click **Deploy**.
5. Add your real production domain in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, and the JSON-LD image URL in `components/Portfolio.tsx`.

## Edit your content
All editable portfolio text, links, experience, projects, skills and feature flags are in `data/content.ts`.

To hide every Download CV button, change:
```ts
export const SHOW_CV_BUTTON = true;
```
to `false`.

To replace the resume, overwrite `public/Rahul_Joshi_Perikala_Resume.pdf` with your latest PDF.

To replace the portrait, overwrite `public/images/rahul-portrait.png`. Keep the filename the same, or update `portraitPath` in `data/content.ts`.

## Important implementation notes
- The contact form uses `mailto:` and opens the visitor's default email app. It does not store submissions. Add a server-side form provider (e.g. Resend/Formspree) if you need hosted form delivery.
- The four project cards are supplied as sample/concept case studies. Replace descriptions and outcomes only with verified, publishable information.
- The 3D hero is dynamically imported with SSR disabled, uses a capped DPR, and has a CSS gradient loading fallback. Reduced-motion preferences disable the card tilt and motion entrance.
- `metadataBase`, sitemap, robots and JSON-LD currently use `your-domain.vercel.app`. Replace this with your deployed domain before launch.
- Your portrait is displayed without face editing or visual filters. The tilt is a CSS perspective interaction on pointer devices.
- No date of birth, marital status or home address is included.
