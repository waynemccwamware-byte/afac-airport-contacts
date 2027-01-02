# AFAC Airport Contacts
Unofficial AFAC contacts for Mexican airports with pilots' corrections as sticky notes. https://afac-airport-contacts.netlify.app

Netlify publishes `site/` and `netlify/functions/` from `main` on every push. Shared by direct link; not on the Control Panel.

- `python3 tools/build.py <control-panel>/tools/ggp-footer/ggp_footer.py` rebuilds `site/index.html` from `tpl.html`, `checks.js`, `app.js`, `data.json`.
- `netlify/lib/checks.mjs` = `checks.js` + an export line; `netlify/lib/data.mjs` = `data.json`. Keep them in step.
- `netlify/functions/notes.mjs`: notes and votes in Netlify Blobs (store `afac-notes`; previews use `afac-notes-test`).
- Env var `ADMIN_KEY` (secret): admin link `/#admin=<key>` shows Remove, Restore and Pause posting.

## Versions
- v1.26 (02-Jan-2027): the scans-not-photos note is gone from the attachment list.
- v1.25 (02-Jan-2027): Enhanced AFAC Flight Plan: a request letter goes first, the manifest covers the crew, and scans rather than photos (AOPA, 11-Jun-2026; CST Flight Services; notice of May 2026).
- v1.24 (02-Jan-2027): opened from the Checklist for an Enhanced AFAC Flight Plan, Compose knows the PDF's name and a pending AIU, and the way home also goes to the Mexican airport it leaves from. On its own, nothing changed.
- v1.23 (01-Jan-2027): inside the Checklist, `gm=1` makes that button Create Gmail draft; the Checklist sends `sh=1` only from phones and tablets.
- v1.22 (01-Jan-2027): inside the Checklist, an Email with PDF attached button (`sh=1`) hands the addresses, subject and message to the Checklist, which has the PDF and opens the share menu.
- v1.21 (01-Jan-2027): the email pop-up opens by link with its details filled in, `#mail=aiu&ap=MMPE&tail=...&date=yyyy-mm-dd` (also owner, pilot, sig, email, route, time, pax, next, org, hum, ltr, file), and runs inside the Checklist for Flying Outside the USA (`po`, `html.emb`; see `IN` in app.js and `mailIn` in mail.js). The AIU application's document list can include the owner's letter.
- v1.20 (31-Dec-2026): every sample value in an empty box starts with "e.g." (App Conventions 3d); date boxes show dd-mmm-yyyy; hints fit their boxes on phones.
- v1.19 (31-Dec-2026): "More below" stays until about half a screen has been scrolled.
- v1.18 (31-Dec-2026): the email pop-up shows "More below" and a fade while there is more to scroll to, and keeps clear of the iPhone clock (App Conventions 3w).
- v1.17 (31-Dec-2026): look matched to the established apps (App Conventions 3a to 3d, 4; measured against Mexican Airstrips, GA Accident Stats, Weather, Fuel, TEC and Emergency Airstrips): palette greys and teal, primary and plain buttons, 11.5 px labels, 36 px fields, step numbers, white Purpose label, airport name 15 px, line spacing. Sticky notes keep their own look.
- v1.16.5 (31-Dec-2026): the Purpose text and the notes at the bottom run full width; the notes are 11.5 px (fine print); See note buttons are centered on their rows.
- v1.16.4 (31-Dec-2026): pull-downs are full height in Safari; Purpose 12.5 px, airport name 17 px, version 11 px and the title's 4 px inset match the other apps.
- v1.16.3 (31-Dec-2026): the registered owner is reduced to letters, digits and hyphens in the subject and the suggested PDF file name.
- v1.16.2 (31-Dec-2026): the AFAC listing has one line, between Comandancia and Inspectors, and less height; vote counts sit beside the buttons.
- v1.16.1 (31-Dec-2026): Refresh page button removed; Reload on the All Apps pill does it, as in the other apps.
- v1.16 (31-Dec-2026): Comandancia section (open by default) with the comandante, office phone and the position-based address `comandancia.<IATA>@afac.gob.mx` (pilot-reported format; `i` in `data.json` = IATA code, set only where INM's 2026 list and OurAirports, or AFAC's own code and OurAirports, agree); it can be voted on, and is listed unticked in Compose Email. Correction choices reworded; no phone box when fixing a name or email. AIU form says Est arrival time (local). Reload on the All Apps pill.
- v1.15.4 (30-Dec-2026): the Enhanced AFAC Flight Plan attachment list is one short line, with a How to file link to the process doc (replaces the link under the box).
- v1.15.3 (30-Dec-2026): Spanish sticky titles read "Nuevo inspector", without a second colon.
- v1.15.2 (30-Dec-2026): iPhone and iPad ignore an earliest date, so the onward flight's calendar is given the flight date to open on.
- v1.15.1 (30-Dec-2026): the onward flight's calendar starts at the flight date, so it never opens on an earlier month.
- v1.15 (29-Dec-2026): the humanitarian checkbox and note are in the AIU application email too; Enhanced AFAC Flight Plan has a checkbox for getting a new AIU on arrival, which adds a note in both languages.
- v1.14 (29-Dec-2026): Email AFAC is now Compose Email to AFAC; sticky notes are smaller and titled PIREP; the Cisco extension is off the page (still in `data.json`); the Enhanced AFAC Flight Plan reminder lists the documents to merge and attach.
- v1.13.2 (28-Dec-2026): link to the suggested filing process in the Enhanced AFAC Flight Plan email.
- v1.13.1 (28-Dec-2026): translation errors show a short code.
- v1.13 (28-Dec-2026): Translate to Spanish in the General email (`netlify/functions/translate.mjs`, Claude through Netlify AI Gateway, billed to Netlify credits): at most 10 a day per connection and 50 a day overall. Messages are not stored.
- v1.12 (28-Dec-2026): third email, General: the pilot's own subject and message, in Spanish, English or both; English alone gets a line of Spanish in front.
- v1.11.1 (28-Dec-2026): the email preview is a short scrolling box on wide screens too, so the action buttons stay near the top.
- v1.11 (28-Dec-2026): Email AFAC is wider and shorter: form and preview side by side from 900 px, related fields share a line on phones.
- v1.10.2 (28-Dec-2026): if the route skips the airport on screen, the AIU email goes to the first landing on the route, with an amber note.
- v1.10.1 (28-Dec-2026): arrival time starts at 11:00 (then the last time used), a real value; the other grey values say "e.g.". The signature has its own email field, under the phone.
- v1.10 (28-Dec-2026): sample emails are all Spanish first, then all English under a divider; reminders (blanks still to fill in, documents to attach) name each item in inverted amber.
- v1.9.1 (28-Dec-2026): dates also take a weekday in front, the month first (Feb 11, 2027) and no year (the next time that day comes).
- v1.9 (28-Dec-2026): dates in Email AFAC are typed dd-mmm-yyyy with a calendar button (App Conventions `.datef`); 3-character Mexican codes (LTO, XLTO, IATA) work in the route.
- v1.8 (28-Dec-2026): Email AFAC button on each airport (`mail.js`): pick a sample email (AIU application, Enhanced AFAC Flight Plan) and the contacts, fill in the flight, and it opens in the pilot’s own email app. Nothing typed there leaves the device through our server.
- v1.7 (28-Dec-2026): caution, without blocking, when a new contact is someone AFAC already lists at that airport; the sticky note shows the post AFAC lists.
- v1.6 (28-Dec-2026): Recent notes, newest first, shows at most 10 (fewer on a small screen); older ones scroll inside the list.
- v1.5 (28-Dec-2026): Refresh page button, right of Share this app: reloads the app and the latest notes, on the same airport.
- v1.4 (28-Dec-2026): "Add an inspector" is its own choice in the correction form. It is stored as a new contact with the post Inspector, so the server is unchanged.
- v1.3.2 (28-Dec-2026): the language fix now comes from the shared footer (v1.24), not this app.
- v1.3.1 (28-Dec-2026): English | Español works with an airport code in the address (#MMLT), where the shared switch did not reload.
- v1.3 (28-Dec-2026): the × in the airport field clears the page (App Conventions §3j); the Worked / Didn't work buttons stay put after a tap.
- v1.2 (28-Dec-2026): the line under the buttons says how many pilots a contact worked or didn't work for.
- v1.1 (28-Dec-2026): report count and "Saved" under the buttons.
- v1.0 (28-Dec-2026): first public version; notes and votes shared; ICAO, AFAC, IATA and older airport codes.
