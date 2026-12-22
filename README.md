# PI | PHONE INDEX by AXT

A static-first smartphone discovery, brand directory and awards website.

## GitHub Pages
1. Open repository **Settings → Pages**.
2. Under Build and deployment choose **Deploy from a branch**.
3. Select the default branch and **/(root)**, then Save.
4. The site will be published at the GitHub Pages URL. A custom domain can be connected later.

## Important static-site limitations
This project intentionally runs on GitHub Pages only. It has no server, database, secure admin authentication, or central form submission endpoint. The brand application and feedback forms open a prefilled email draft; the visitor must send it. Content edits require changing files in the repository and publishing a new commit.

Never place admin passwords, GitHub personal access tokens, private keys or other secrets in this public repository. A front-end-only admin login cannot securely protect write access.

## Content
- `index.html`: page structure
- `assets/style.css`: visual system and responsive styling
- `assets/app.js`: navigation, theme, language toggle and sample directory
- `data/pi-keywords.json`: searchable keyword seed list

Sample phone entries are clearly marked as placeholders and should be verified before publication as award winners or recommendations.
