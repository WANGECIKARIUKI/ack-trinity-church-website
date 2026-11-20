# ACK Trinity Church — website concept demo

A frontend-only React/Vite concept for presentation and feedback. All church details, sermon entries, events, contact information and project figures are illustrative placeholders. Confirm all information and obtain approval before public use.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Demo access
- Public site: `/`
- Admin concept: `/admin`
- Demo admin access is intentionally simulated; it has no real authentication or backend.
- Sermon uploads are simulated in browser memory only. No files are sent to a server or persisted.

## Before presenting
Replace placeholder information and images with church-approved materials. Confirm the church's preferred name, location, service schedule, ministries, contact details, safeguarding/privacy requirements, image permissions and media publishing process.


## Monthly Word feature (demo)
The homepage displays a sample Word for the Month section immediately after the hero. In `/admin`, choose **Monthly word** to edit the label, month, theme, Bible verse, scripture reference and reflection. Saving updates this browser's local storage and the homepage display. This is demo-only persistence; a production version needs a shared database and authenticated admin access.

Decorative arrow glyphs have been removed from navigation, links and calls to action.


### Demo photography
The project includes original illustrative East African church/community imagery in `public/images/`. These are concept visuals, not photographs of ACK Trinity members or facilities. Replace them with church-approved photographs before launch.


Typography update: larger, more readable body text, navigation, buttons, labels, sermon and event details, and admin controls across desktop and mobile breakpoints.

Mobile refinement: welcome scripture is section 01 and the monthly reflection is section 02. The editorial labels are intentional; mobile spacing, verse line length, scripture references, and readable type sizes have been refined.

## Favicon and app icon
The project includes a custom ACK Trinity-inspired favicon in `public/favicon.svg`, a 32px PNG fallback, and an Apple touch icon. The icon uses the site's forest-green, warm-ivory and clay palette, with a cross above an open Bible motif. `index.html` links these assets for browser tabs and supported mobile bookmarks.


### ACK Trinity favicon
The site uses the Option 3 Trinity Symbol favicon: terracotta background, gold interwoven Trinity knot, and a cream cross. Assets are in `public/`: `favicon.svg`, `favicon-32.png`, `favicon-48.png`, and `apple-touch-icon.png`. The browser theme colour is matched to the terracotta icon.
