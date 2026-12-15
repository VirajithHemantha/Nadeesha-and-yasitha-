# Nadeesha & Shaminga Wedding Invitation

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- All wedding details (names, parents, date, venue, photos) live in `src/weddingConfig.ts`.
  The link preview text is in `index.html`.
- `/admin` generates personalized guest links and WhatsApp messages.

## RSVP and wishes in Google Sheets

Already connected. To set it up again with a new sheet or script:

1. Open https://script.new and paste in `google-apps-script/code.gs`.
2. Set `SPREADSHEET_ID` in the script. Do not commit the real ID to this repository.
3. Run `setup` once and allow access. It creates the `RSVP` and `Wishes` sheets with headers.
4. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
5. Paste the `/exec` URL into `googleScriptUrl` in `src/weddingConfig.ts` and push.

If a response cannot be saved, the form shows an error instead of losing it silently.
Wishes are saved to the sheet only and are not shown on the invitation.
