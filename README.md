# SnipStash

SnipStash is a web app for saving, tagging, searching and sharing your own code snippets.

**Live:** https://snipstashcode.vercel.app

You write snippets in a code editor, group them into collections, and tag them. Each snippet is private by default. You can make it public so it appears on the Discover page, or send its private share link to one person.

Built with Next.js 16 (App Router), React 19, Prisma, PostgreSQL on Neon, and Auth.js v5.

## Run it locally

Requires Node.js 20.9 or newer and a PostgreSQL database.

```bash
git clone https://github.com/Nnaval/Snipstash.git
cd Snipstash
npm install
```

Copy the example environment file and fill in the values (see [Environment variables](#environment-variables)):

```bash
cp .env.example .env
```

At minimum you need `DATABASE_URL`, `AUTH_SECRET` and `AUTH_URL`.

Apply the migrations and start the dev server:

```bash
npx prisma migrate deploy
npx prisma generate
npm run dev
```

Open http://localhost:3000 and register an account.

## What it does

**Snippets**
- Write code in a CodeMirror editor. The language support for the editor is loaded only when you pick that language.
- 19 languages: JavaScript, TypeScript, JSX, TSX, Python, HTML, CSS, JSON, Markdown, SQL, Java, C, C++, Rust, Go, PHP, XML, Bash, plain text.
- Code is highlighted on the server with Shiki, using the `github-dark-default` theme.
- Each snippet has a title (up to 100 characters), an optional description, up to 10 tags (1–30 characters each), and an optional collection.
- Copy the code with one click.

**Organizing and finding snippets**
- Collections group snippets. Deleting a collection keeps its snippets and removes them from the collection.
- The dashboard searches title, description, code, language and tag names. Matching is case-insensitive.
- Filter by language, tag or collection. Sort by newest, oldest, recently updated, or title A–Z / Z–A.
- Search and filter state is kept in the URL.

**Sharing**
- A **public** snippet appears on `/explore`, at `/snippet/<id>`, and on the owner's profile at `/user/<id>`.
- Every snippet, public or private, has a share link at `/s/<shareToken>`. Anyone with the link can view the snippet.
- `/explore` supports search, a language filter, sorting, and cursor-based pagination (20 per page). Results are cached for 30 seconds and refreshed whenever a snippet is created, updated or deleted.

**Accounts**
- Sign up with email and password, or sign in with Google.
- Passwords are hashed with bcrypt.
- Forgot-password flow: the app emails a reset link through Resend. The link works once and expires after one hour. The form gives the same response whether or not the email has an account.
- Settings page: change name and email, change password (email accounts only), delete the account. Deleting an account deletes all of that user's snippets and collections.
- `/dashboard` requires a signed-in user. `proxy.js` sends signed-out users to `/login`, and sends signed-in users from `/login` or `/register` to `/dashboard`.

**Other**
- Dark theme by default, with a light theme toggle.
- Generated Open Graph image, `sitemap.xml` (includes up to 500 public snippets) and `robots.txt`.
- Security headers set in `next.config.mjs`: HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.

## How it's built

Pages are Server Components that query the database through Prisma. Client components are used only for interactive parts: the editor, forms, dropdowns, and copy/share buttons.

There are no REST endpoints for app data. All writes are Server Actions in `lib/`:

| File | Actions |
| --- | --- |
| `lib/snippet-actions.js` | create, update, delete snippet |
| `lib/collection-actions.js` | create, update, delete collection |
| `lib/auth-actions.js` | register, email login, Google login |
| `lib/password-reset-actions.js` | request reset, reset password |
| `lib/settings-actions.js` | update profile, change password, delete account |

Each action checks the session and confirms the user owns the record before changing it. The only route handler is `app/api/auth/[...nextauth]`, used by Auth.js.

Sessions use JWTs. The Prisma adapter stores users and linked OAuth accounts. Prisma connects through the Neon serverless driver adapter (`lib/db.js`).

### Data model

```mermaid
erDiagram
    User ||--o{ Snippet : owns
    User ||--o{ Collection : owns
    User ||--o{ Account : "OAuth accounts"
    Collection |o--o{ Snippet : groups
    Snippet ||--o{ SnippetTag : has
    Tag ||--o{ SnippetTag : labels
```

Tags are shared across all users by name. `SnippetTag` is the join table.

### Migrations

- `0001_init`: initial schema.
- `0002_add_share_token`: adds `Snippet.shareToken`. It adds the column as nullable, fills existing rows with `gen_random_uuid()`, then makes the column required and unique. New snippets get a cuid. This token is what makes `/s/<token>` links unguessable, so private snippets can be shared without exposing their IDs.
- `0003_add_performance_indexes`: replaces the single `userId` index with `(userId, createdAt DESC)` for the dashboard's default sort. Adds `(isPublic, createdAt DESC)` for the Discover feed and an index on `language` for the language filter.

## Environment variables

| Variable | Required | Used for |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string. The app throws an error without it. |
| `AUTH_SECRET` | Yes | Signing session tokens (read by Auth.js). |
| `AUTH_URL` | Yes | Base URL in password reset links, sitemap, robots.txt and page metadata. |
| `GOOGLE_CLIENT_ID` | For Google sign-in | Google OAuth client. |
| `GOOGLE_CLIENT_SECRET` | For Google sign-in | Google OAuth client. |
| `RESEND_API_KEY` | For password reset | Sending reset emails. |

For Google sign-in, add `<AUTH_URL>/api/auth/callback/google` as an authorized redirect URI in Google Cloud Console.

Reset emails are sent from `onboarding@resend.dev`, Resend's shared test address. Resend only delivers mail from that address to the email on your Resend account. To email other users, verify a domain in Resend and change the `from` address in `lib/email.js`.

## Scripts

| Command | What it runs |
| --- | --- |
| `npm run dev` | `next dev` |
| `npm run build` | `prisma migrate deploy && prisma generate && next build` |
| `npm run start` | `next start` |
| `npm run lint` | `eslint` |

`npm run build` applies pending migrations, so the database needs to be reachable at build time.

## Project layout

```
app/
  (landing)/              landing page
  (public)/explore/       Discover feed
  (public)/snippet/[id]/  public snippet page
  (public)/s/[token]/     share-link page
  (public)/user/[id]/     public profile
  dashboard/              signed-in app: snippets, collections, settings
  login/ register/ forgot-password/ reset-password/
  api/auth/[...nextauth]/ Auth.js handler
components/               UI, grouped by area (dashboard, landing, public, snippet)
hooks/                    useInView
lib/                      auth, db, Shiki, email, server actions
prisma/                   schema and migrations
proxy.js                  route protection
```

## Known limitations

- Search uses case-insensitive substring matching (`ILIKE`), not a full-text index.
- A share link can't be revoked or regenerated. It changes only if the snippet is deleted.
- The minimum password length is 6 characters at sign-up and 8 for password reset and password change.
- Password reset emails are sent from Resend's test address, so they only reach the Resend account owner. Other users can't reset their passwords until a sending domain is verified.
- There are no automated tests.
