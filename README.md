# PI | PHONE INDEX by AXT

A smartphone discovery, brand directory, awards and device archive website.

## Hosting
The front end is designed for GitHub Pages:
1. Open repository **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/(root)`, then Save.
4. The site will be published at the GitHub Pages URL. A custom domain can be connected later.

## Database
PI uses its own Supabase project, separate from AXT's other projects.

- Project ref: `wjqnrpqozfelarbgwcdb`
- Region: Frankfurt, Germany (`eu-central-1`)
- Current organization plan: Free
- Browser client: Supabase JS v2
- Public pages read approved brands, published phones and published awards.
- Brand applications, archive requests and feedback are written to Supabase.
- Brand submissions and contact details are not publicly readable.
- Database tables use Row Level Security (RLS). Admin-only changes require a user ID in `public.admin_roles`.

The browser code contains only the Supabase **publishable** key. This key is intended for public client applications and is protected by RLS. **Never add a service-role key, database password, admin password, GitHub token or other secret to this public repository.**

## Current implementation status
- Brand directory, brand logos and social links load from the database.
- Published phone profiles and award records load from the database.
- Brand registration, AXT archive requests and feedback forms submit to the database.
- The secure admin dashboard and first admin account assignment are not yet configured. Until then, content administration must be performed through the Supabase dashboard by an authorized project owner.
- No unverified sample phone models or award winners are seeded as facts.

## Main files
- `index.html`: page structure and Supabase client loader
- `assets/style.css`: visual system and responsive styling
- `assets/app.js`: database reads, form submissions, navigation and theme
- `data/pi-keywords.json`: keyword dataset

## Free-plan note
The project was created with a quoted project cost of **$0/month** under the current Free organization plan. Free plans have usage and feature limits; monitor the Supabase Usage page and do not upgrade to a paid plan unless the account owner explicitly chooses to do so.
