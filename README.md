# Grindset

A calm, readable web app that helps neurodivergent people set goals and finish tasks.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended) and npm

## Running Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Other Scripts

- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run the linter (`oxlint`)

## Project Structure

- `docs/` — Project audit, brief, and build progress checklist
- `src/tokens.css` — Single source of truth for all colour tokens
- `src/index.css` — Tailwind CSS import, base styles, focus ring, and reduced-motion rules
- `src/App.jsx` — Responsive layout shell with the five empty tabs (`Home`, `Tasks`, `Projects`, `Focus`, `Fitness`)
