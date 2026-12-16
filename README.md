# Wizard Score

Digitaler Punkteblock für das Kartenspiel Wizard. Eine statische Seite ohne Server und ohne Konto, der Spielstand bleibt im Browser des Geräts.

## Online stellen (GitHub Pages)

1. Alle Dateien dieses Ordners in ein GitHub-Repository hochladen (Branch `main`, Hauptordner).
2. Im Repository: Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
3. Die Datei `CNAME` enthält die eigene Domain (`wizardscore.de`). Bei anderer Domain die Zeile anpassen.
4. Beim Domain-Anbieter die DNS-Einträge setzen:
   - A-Einträge für `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - CNAME für `www`: `<github-name>.github.io`
5. In Settings → Pages unter „Custom domain“ die Domain eintragen und „Enforce HTTPS“ anhaken, sobald es angeboten wird.

## Vor dem Teilen

- Impressum im Fußbereich von `index.html` ergänzen oder prüfen, ob es nötig ist (rechtlich nicht geprüft).
- Bei Änderungen an Dateien in `sw.js` die `VERSION` erhöhen, damit Handys die neue Fassung laden.

Schriften: Outfit und Inter, SIL Open Font License (siehe `fonts/`).
