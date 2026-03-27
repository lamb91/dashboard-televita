# Televita Dashboard — Voicebot CUP

Dashboard interna generata dalla trascrizione del briefing del 26/03/2026.

## Stack
- React 18 + Vite 5
- Zero dipendenze UI esterne
- Deploy: Netlify (configurato)

## Deploy rapido su Netlify

1. Carica questa cartella su GitHub
2. Vai su [netlify.com](https://netlify.com) → "Add new site" → "Import from Git"
3. Seleziona il repo
4. Netlify rileva automaticamente `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy → live in ~1 minuto

## Sviluppo locale

```bash
npm install
npm run dev
```

## Struttura

```
src/
  App.jsx       # Componente principale (tutto in un file)
  main.jsx      # Entry point React
index.html      # Entry HTML Vite
netlify.toml    # Config deploy
vite.config.js  # Config Vite
```

## Contenuti dashboard

- **Riassunto call** — contesto, KPI, note
- **Flusso conversazionale** — bot Tania, step A→F con distinzione pre-esistente/introdotto dal bot
- **Capitolato tecnico** — stato elementi: definito / todo / in corso / critico
- **Prossimi passi** — checklist interattiva con priorità
- **Partecipanti** — stakeholder con ruoli e note
