# PI | PHONE INDEX by AXT

PI is an international smartphone information, evaluation, awards and archive platform under AXT.

## Live website
https://ebidarya630-bit.github.io/PI/

If GitHub Pages is not enabled yet, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then Save.

## Architecture and free-tier rule
- Frontend: GitHub Pages (static hosting).
- Database, authentication and media: a dedicated Supabase project for PI.
- Supabase project ref: `wjqnrpqozfelarbgwcdb`.
- Region: Frankfurt, Germany (`eu-central-1`).
- Current organization plan: Free. No paid upgrade has been configured.
- The frontend uses only the Supabase publishable key. Never add a service-role key, secret key, database password, admin password or GitHub token to this public repository.

Supabase Free has usage and project limits. Monitor Usage in the dashboard. Do not upgrade to a paid plan without the account owner's explicit decision.

## Public features
- English default and Persian interface toggle.
- Light mint/white design, dark theme option, responsive navigation and animated visual system.
- Search across published brand and phone records plus the 5,000-term public keyword index.
- Admin-managed homepage feature slides.
- Brand directory, individual shareable brand profiles, brand history, logo wall, official YouTube and Instagram links.
- Published smartphone profiles with manufacturer-sourced specifications, source links, verification dates, PI score breakdowns, pros/cons, image galleries, moderated reviews and shareable URLs.
- Annual award archive with shareable award records.
- Verifiable PI certificates with unique codes and published usage terms.
- AXT physical archive contribution form and delivery-status workflow.
- Brand application form with company identity, founding year, management, contact, social links, logo URL, history and description.
- Feedback form.

## Admin Studio
Open `admin.html` or choose **Admin Studio** in the website menu.

The dashboard supports:
- Reviewing, approving and rejecting brand applications.
- Creating, editing and deleting brands and logos.
- Creating, editing and deleting phone profiles, specifications, PI scores and multiple gallery images.
- Managing annual awards and their publication state.
- Issuing and revoking certificates with unique verification codes, criteria and usage terms.
- Managing homepage sliders.
- Editing multilingual page content.
- Tracking AXT archive requests.
- Moderating phone reviews.
- Reading visitor feedback.

**One-time administrator setup is required.** Follow [ADMIN-SETUP.md](ADMIN-SETUP.md). The admin account is a normal Supabase Auth user with an explicit row in `public.admin_roles`. The admin interface cannot grant itself access.

## Database security
- Row Level Security is enabled on exposed public tables.
- Public visitors can read only approved brands, published phones/awards, verified certificates, active slides, published page content and moderated phone reviews.
- Brand applications, archive requests and feedback are not publicly readable.
- Admin writes require the authenticated user to be present in `public.admin_roles`.
- Storage uploads are restricted to authorised admins; public media reads use the public buckets.

## Shareable pages
- `index.html#section-id` for named homepage sections.
- `detail.html?type=brand&slug=...` for a brand profile.
- `detail.html?type=phone&slug=...` for a phone profile.
- `detail.html?type=award&id=...` for an award record.
- `detail.html?type=certificate&code=...` for certificate verification.

## Main files
- `index.html`: public homepage
- `assets/style.css`: visual system
- `assets/app.js`: public data loading, search, language, forms and theme
- `admin.html`, `assets/admin.js`, `assets/admin.css`: secure admin workspace
- `detail.html`, `assets/detail.js`, `assets/detail.css`: shareable public profiles
- `data/pi-keywords.json`: public search vocabulary

## Important
The 5,000-term index is a public search vocabulary because this is a public GitHub repository. It is not a secret file. Do not store credentials or private information in it. The initial directory contains eight approved brand profiles and three manufacturer-verified flagship phone profiles (Samsung Galaxy S26 Ultra, Apple iPhone 17 Pro Max and Xiaomi 17 Ultra). Their source links and verification date are stored with each record. PI scores and award winners remain blank until PI performs and publishes its own evaluation; no score or award has been fabricated.
