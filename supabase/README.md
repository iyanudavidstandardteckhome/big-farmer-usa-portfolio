# Supabase lead storage

The site stores only visitor access requests and submitted buyer inquiries. It does not store assistant questions, catalog searches, or demo-cart activity. Lead rows are private; the public website has no read access. The project owner can review submissions in the authenticated Supabase dashboard.

## Setup before using real visitor data

1. Create a Supabase project in an appropriate region under an account you control. Keep project membership limited to people who should see leads.
2. In the Supabase SQL editor, run `schema.sql`.
3. Enable the `pg_cron` extension for the database, then run `retention.sql`. This schedules deletion 12 months after each submission. Verify the job appears in `cron.job`.
4. Install and authenticate the Supabase CLI, then link this folder to your project:

   ```text
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   ```

5. Set the exact production website origin (scheme and host only) and deploy the function:

   ```text
   supabase secrets set SITE_ORIGIN=https://your-domain.example
   supabase functions deploy submit-lead
   ```

   The function uses Supabase's server-side secret key. Never put a secret/service-role key in website files. The function is configured for public invocation and validates the origin, request shape, consent, and honeypot on the server.

6. In `public-config.js`, set `leadFunctionUrl` to `https://YOUR_PROJECT_REF.supabase.co/functions/v1/submit-lead` and `publishableKey` to the project's public/publishable API key. A publishable key is designed to appear in frontend code; it is not an admin or service-role key.
7. Before launch, update `privacy.html` with the responsible legal business name and actual Supabase region. Confirm the applicable privacy/legal requirements and deletion-request process for the countries you serve.
8. Test only with made-up contact details. Confirm anonymous users cannot select rows, the owner can view them in Supabase, the 12-month cleanup job runs, and deletion requests are handled. Delete test rows afterward.

The public endpoint has origin validation and a honeypot, but neither is authentication or complete bot protection. Add a suitable CAPTCHA and rate limiting before promoting the form broadly. The static website's browser gate is only a visual gate; anyone can inspect or bypass its content. Use real server-side authentication if the content itself must be restricted.
