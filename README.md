<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/ddac27a5-caf0-415c-a7a8-0d6e25fda24b

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy on Netlify

Configured for Netlify **static build** (`dist`) plus **serverless functions** for `/api/health` and `/api/translate`. Local `server.ts` is for development only.

1. Connect the repo in [Netlify](https://app.netlify.com/) (build reads `netlify.toml`).
2. Add environment variable **`GEMINI_API_KEY`** for admin translations.
3. Optional local parity: `npx netlify dev` after `npm install`. Or keep using `npm run dev` (Express on port 3000).
