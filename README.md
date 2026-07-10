# Miranit Website

Statische Website für Miranit (HTML/CSS/JS, keine Build-Tools nötig).

## Struktur

- `index.html` – Startseite
- `produktionslinien.html` – Produktionslinien
- `rohstoffe.html` – Rohstoffe
- `kontakt.html` – Kontakt
- `impressum.html` – Impressum
- `css/style.css` – Styles
- `js/main.js` – Scripts

## Lokal ansehen

Einfach `index.html` im Browser öffnen, oder mit einem lokalen Server:

```bash
python3 -m http.server 8000
```

## Deployment

`.github/workflows/deploy.yml` deployt die Seite automatisch via GitHub Pages bei jedem Push auf `main`. Damit das funktioniert, muss in den Repo-Einstellungen unter **Settings → Pages** die Source auf **GitHub Actions** gestellt werden.
