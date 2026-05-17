# FitForge — Dein Fitness-Coach

Interaktive Trainingspläne, 3D-Muskelkarte und Fortschritts-Tracking — alles an einem Ort.

## 📱 Als App installieren

### Android
1. **Chrome** öffnen → Live-Demo besuchen
2. ⋮ (3 Punkte) → **"App installieren"** oder **"Zum Startbildschirm hinzufügen"**
3. App startet im Vollbild mit eigenem Icon

### iOS (iPhone / iPad)
1. **Safari** öffnen → Live-Demo besuchen
2. Teilen-Button (mittig unten) → **"Zum Home-Bildschirm"**
3. Name bestätigen → App erscheint auf dem Homescreen

### Windows
1. **Edge** öffnen → Live-Demo besuchen
2. ⋮ → **Apps** → **"Diese Seite installieren"**

## 🖥️ Selbst hosten

```bash
git clone https://github.com/<user>/fitforge.git
cd fitforge
npm install
npm start
```

Öffne `http://localhost:3000` im Browser.

## 🏗️ Produktions-Build

```bash
npm run build
npx serve -s build
```

## ⚡ Features

- **82 Übungen** mit wissenschaftlichen Erklärungen, EMG-Daten und Studien
- **3D-Hantel** (Three.js) mit Scroll- und Touch-Interaktion
- **Multi-View Muskelkarte** (Vorder-/Rücken-/Seitenansicht)
- **8 Trainingspläne** (Ganzkörper, OK/UK, PPL, Bro-Split, Anterior/Posterior, …)
- **Custom Plan Builder** mit localStorage-Persistenz
- **KI-Analyse** — zeigt trainierte vs. vernachlässigte Muskelgruppen
- **PWA** — offline-fähig, installierbar auf allen Plattformen
- **Dark Theme** — augenschonend, rot-schwarzes Design

## 🛠️ Tech Stack

React 19 · TypeScript 5 · Three.js · Framer Motion · Recharts · Tailwind CSS 3
