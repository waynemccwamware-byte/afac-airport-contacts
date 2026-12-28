# AFAC Airport Contacts
Unofficial AFAC contacts for Mexican airports with pilots' corrections as sticky notes. https://afac-airport-contacts.netlify.app
- `python3 tools/build.py <control-panel>/tools/ggp-footer/ggp_footer.py` rebuilds `site/index.html` from `tpl.html`, `checks.js`, `app.js`, `data.json`.
- `netlify/lib/checks.mjs` = `checks.js` + an export line; `netlify/lib/data.mjs` = `data.json`. Keep them in step.
- `netlify/functions/notes.mjs`: notes and votes in Netlify Blobs (store `afac-notes`; previews use `afac-notes-test`).
- Env var `ADMIN_KEY` (secret): admin link `/#admin=<key>` shows Remove, Restore and Pause posting.
