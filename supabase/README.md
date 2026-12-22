# AKSSTAGGA Supabase setup

## Configure the project

1. Create a Supabase project, then copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and the server-only `SUPABASE_SERVICE_ROLE_KEY` from the Supabase project API settings. Keep the service role key out of browser code and source control.
3. Run `migrations/202612130001_site_backend.sql` in the Supabase SQL Editor. This creates the catalog, journal, page content, inquiries, RLS policies and the private `private-site-media` bucket.
4. Run `seed.sql` in the SQL Editor to copy the current catalog and journal content into the database.
5. In Supabase Auth, create the studio administrator account. Set its **app metadata** to `{"role":"admin"}`. Do not use user metadata for authorization. The role is checked on the server and by database policies.
6. Restart Next.js and sign in at `/admin/login`.

## What is connected

- The consultation form submits to `POST /api/contact`; successful submissions are stored in `inquiries`.
- The admin session uses Supabase Auth cookies. `/admin` and admin APIs check the verified user and the `app_metadata.role` value.
- `GET /api/content/{categories|collections|pieces|journal|sections}` returns published content only.
- `/api/admin/{categories|collections|pieces|journal|sections}` provides authenticated list and create operations. The matching `/{slug}` endpoint supports edits and deletes.
- `GET /api/admin/inquiries` lists recent consultation requests; `PATCH /api/admin/inquiries/{id}` changes their status.
- `POST /api/admin/media` accepts JPG, PNG, WebP and AVIF images up to 12 MB. Uploads go to the private bucket; the response includes a 10-minute signed preview URL and the object path to save on a content record.
- The homepage Spotlight carousel reads published `spotlight_looks`. Publishing requires an explicit image and public-credit permission confirmation; the admin section can create and edit those looks.

The SQL seed keeps the current `/images/...` paths so the existing frontend continues to render while content is connected. Those files are still served from `public/` and are therefore public. To move an asset behind Supabase Storage, upload it through the admin media endpoint, save the returned object path to its content record, and update the page to use the signed image URL returned by the server content helper. A private bucket prevents direct public-bucket listing and access; a visitor can still save or capture an image that the page renders.

The service role key is used only in server modules to create signed URLs. Database reads and writes use the user's session and RLS. Never prefix the service role key with `NEXT_PUBLIC_`.
