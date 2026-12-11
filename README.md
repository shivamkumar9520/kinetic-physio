# Kinetic Physio & Rehab (React + Vite)

Frontend-only 3-page physiotherapy website: Home, About Us, Contact Us.

## Run locally
npm install
npm run dev

## Build
npm run build

## Deploy
Vercel: import the GitHub repo (framework: Vite). `vercel.json` handles routing.
Netlify: build command `npm run build`, publish directory `dist` (`public/_redirects` handles routing).

## Structure
src/pages (Home, About, Contact), src/components (Navbar, Footer, Ui, RomDial, ContactForm), src/data.js (all content).
