# PI Admin account setup (one-time)

The public website is hosted on GitHub Pages. Admin access is handled by Supabase Auth and a database role. A filename or hidden file is **not** used as a password or authentication mechanism.

## 1. Create the administrator login
1. Open the PI Supabase project: https://supabase.com/dashboard/project/wjqnrpqozfelarbgwcdb
2. Open **Authentication → Users**.
3. Choose **Add user** and create the administrator using an email address controlled by the project owner.
4. Use a unique password and keep it private. Do not put it in GitHub or send it in chat.
5. Copy the new user's UUID from the Users list.

If email confirmation is enabled, confirm the account in the dashboard or complete the email confirmation flow before signing in.

## 2. Grant the PI administrator role
Open **SQL Editor** in the same project and run this query after replacing the UUID with the exact Auth user UUID:

```sql
insert into public.admin_roles (user_id, role)
values ('REPLACE-WITH-AUTH-USER-UUID', 'admin')
on conflict (user_id) do update set role = excluded.role;
```

Only the project owner should run this query. The admin interface cannot add its own role, and public visitors cannot grant themselves admin access.

## 3. Sign in
Open the PI website and select **Admin Studio** in the menu or visit:

https://ebidarya630-bit.github.io/PI/admin.html

Sign in with the email and password created in step 1.

## Security notes
- Never publish a Supabase service-role key, secret key, database password, admin password, or GitHub token.
- The frontend uses only the Supabase publishable key. Database Row Level Security controls access.
- Do not give the admin login to brand applicants or visitors.
- If an admin account is compromised, remove its row from `public.admin_roles` and reset/revoke its Auth sessions.
