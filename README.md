# Pavan Travels — React Website

A responsive React + Vite website for Pavan Travels, Vijayawada.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Open the terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Create production build

```bash
npm run build
```

The production website will be generated in the `dist` folder. You can deploy that folder to Netlify, Vercel, GitHub Pages (with suitable Vite base configuration), or any static hosting provider.

## Important: verify before publishing
- The WhatsApp booking link currently uses **94943 53506** (international format `919494353506`).
- The second phone number is **94935 60676**.
- Confirm that the first number has WhatsApp enabled. If the second number is the WhatsApp number, edit `whatsapp` in `src/data.js`.
- Tariff values are transcribed from the supplied image. The image says the tariff is effective from March 2023; confirm current prices before publishing.
- The original night-waiting note is unclear. It is intentionally flagged for confirmation on the website.
- Update vehicle details, rates, phone numbers and notes in `src/data.js`.

## Project structure

```text
pavan-travels/
├── index.html
├── package.json
├── README.md
├── public/
└── src/
    ├── App.jsx
    ├── data.js
    ├── main.jsx
    └── styles.css
```
