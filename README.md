# Nikhil Namdeo — Portfolio

A responsive React + Vite + Tailwind CSS portfolio starter with Motion animations, an interactive terminal, project filtering, and optional GitHub repository integration.

## Requirements

- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm
- VS Code (recommended)

## Run locally

1. Extract this ZIP.
2. Open the `nikhil-portfolio` folder in VS Code.
3. Open the integrated terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Personalize before publishing

Edit `src/data.js`:
- Replace the sample email address.
- Replace GitHub, LinkedIn and Instagram placeholder URLs.
- Update skills so they accurately reflect your current ability.
- Add real project links and repository URLs.
- Update journey milestones and dates.

### GitHub integration

1. Copy `.env.example` to a new file named `.env`.
2. Set `VITE_GITHUB_USERNAME=your_actual_github_username`.
3. Restart the Vite server.

The GitHub section uses the public GitHub REST API. It does not need a personal access token for basic public repository information. Public API rate limits apply.

## Add your own photograph

The hero currently uses an initials-based illustration placeholder.

To use a portrait:
1. Put an optimized image in `public/images/`.
2. Replace the `.portrait-placeholder` block in `src/App.jsx` with an `<img>` element.
3. Give the image meaningful alt text and use a responsive crop.

## Important integration notes

- The contact form opens the visitor's email application using a `mailto:` draft. It does not send email directly.
- The guestbook is currently a front-end preview. It does not save or publish messages. Connect Supabase, add server-side validation, moderation and rate limiting before enabling public submissions.
- Blog cards are sample placeholders. Replace them with real MDX articles before presenting them as published posts.
- Project cards describe starter project concepts. Update status, links and descriptions to match what you have actually built.
- The 3D area is represented by lightweight CSS artwork in this first release. A Three.js scene can be added later if it improves the experience.

## Production build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder to Vercel or another static hosting provider.

## Suggested next improvements

1. Add your real portrait and social URLs.
2. Add screenshots and case studies for completed projects.
3. Connect Supabase for a moderated guestbook.
4. Publish genuine technical notes with MDX.
5. Add a lightweight 3D scene only after the core site is polished.
