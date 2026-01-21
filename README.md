# Imposter

A mobile-first Progressive Web App (PWA) social deduction party game. Find the imposter among your friends!

## Features

- **Pass-the-phone gameplay**: Each player views their secret role privately
- **Two game modes**: 
  - No Word: Imposter doesn't know the secret word
  - Different Word: Imposter gets a similar but different word
- **Built-in timer**: Discussion phase with start/pause/reset controls
- **Secret voting**: Pass-the-phone voting system
- **Word pack manager**: Add custom categories, words, and pairs
- **Works offline**: Full PWA support - install on your home screen
- **iPhone optimized**: Safe area support, large tap targets, dark mode

## Tech Stack

- React 19
- TypeScript
- Vite
- Zustand (state management)
- vite-plugin-pwa (offline support)

## Development

### Prerequisites

- Node.js 18+ 
- npm 9+

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Deployment

The built app is a static site that can be hosted on any static hosting provider.

### Deploy to Netlify (Recommended)

#### Option 1: Drag and Drop

1. Run `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist/` folder to the upload area
4. Done! You'll get a URL like `https://random-name.netlify.app`

#### Option 2: Git-based Deploy

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repo at [Netlify](https://app.netlify.com)
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click "Deploy"

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

### Deploy to GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run `npm run deploy`

### Important Notes

- **HTTPS Required**: PWA service workers only work over HTTPS. All the hosting providers above provide free HTTPS.
- **First Load**: The app caches all assets on first load. After that, it works fully offline.

## Install on iPhone

1. **Open in Safari** - This only works in Safari browser
2. **Tap Share button** - The square with arrow at the bottom
3. **Tap "Add to Home Screen"** - Scroll down in the share menu
4. **Launch from home screen** - Tap the new Imposter icon

The app will launch in full-screen mode and work offline!

## Game Rules

1. **Setup**: Add 3-20 players, choose number of imposters (1-3), select game mode and category
2. **Reveal**: Each player privately views their role card (Crew or Imposter) and word
3. **Discussion**: Players take turns giving one-word clues about their word
4. **Voting**: Secret pass-the-phone voting to identify the imposter
5. **Results**: See who was caught and the actual words

### Tips for Players

- **Crew members**: Give clues that are specific enough to show you know the word, but vague enough that the imposter can't guess it
- **Imposters**: Listen carefully to other clues and try to blend in
- In "Different Word" mode, the imposter has a similar word - this makes blending in easier but also riskier!

## Word Pack JSON Schema

```json
{
  "packName": "My Custom Pack",
  "categories": [
    {
      "id": "unique-id",
      "name": "Category Name",
      "words": ["Word1", "Word2", "Word3"],
      "pairs": [
        { "a": "Similar1", "b": "Similar2" }
      ]
    }
  ]
}
```

## License

MIT
