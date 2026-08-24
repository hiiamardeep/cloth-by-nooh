# NOOH Clothing — Google Sheets CMS Setup

## Folder structure

- index.html
- css/style.css
- js/config.js
- js/api.js
- js/main.js
- google-apps-script/Code.gs

## Google Sheet columns

### Business
key | value

### Collection
id | title | category | image | active

### Services
id | name | description | price | active

### Hero
eyebrow | title | description | background_image | button_text | button_link | active

### Orders
timestamp | type | name | phone | service | date | time | notes

## Setup

1. Upload/import the cleaned XLSX into Google Sheets.
2. Open Extensions -> Apps Script.
3. Paste google-apps-script/Code.gs.
4. Replace PASTE_YOUR_GOOGLE_SHEET_ID_HERE with the spreadsheet ID.
5. Deploy as a Web app:
   - Execute as: Me
   - Who has access: Anyone
6. Copy the deployment URL.
7. Paste it into js/config.js.
8. Host the website normally on Cloudflare Pages, GitHub Pages, or another static host.

## Important

Do NOT expose the Orders sheet through the public GET API. The included Apps Script deliberately keeps Orders private while allowing appointment submissions through POST.

For images, use direct image URLs ending in an image resource or a CDN URL. A normal Unsplash photo-page URL is not a valid CSS/image URL.
