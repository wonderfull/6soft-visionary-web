# 6soft Visionary Web

Modern marketing site for 6soft built with Vite, React, TypeScript, Tailwind CSS, and the shadcn/ui component library.

## Prerequisites

- Node.js 18.18+ (or any 18.x/20.x release supported by Vite)
- npm 9+ (ships with Node) or an alternative package manager such as pnpm/bun
- An EmailJS account (for the contact/get-started/careers forms)
- Optional: an authentication endpoint or static credentials for the basic sign-in experience

Verify your tooling:

```bash
node --version
npm --version
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` (or `.env`) file in the project root with the required environment variables (see [Configuration](#configuration)).
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open the printed URL (defaults to `http://localhost:8080`) in your browser.

The dev server supports hot module replacement. Press `Ctrl+C` to stop it.

## Available Scripts

- `npm run dev` – launch Vite in development mode.
- `npm run build` – produce a production build in `dist/`.
- `npm run build:dev` – create a non-minified build that is easier to debug.
- `npm run preview` – serve the production build locally (run `npm run build` first).
- `npm run lint` – run ESLint. The generated shadcn/ui files currently trigger a few warnings; address or ignore as needed.

## Configuration

All configuration values are exposed via Vite environment variables (`VITE_*`). Add them to `.env.local` (ignored by Git) or your hosting provider.

### Authentication (optional)

The login page can work against either a remote endpoint or static fallback credentials:

```
# Point to a POST endpoint that returns 2xx on success.
VITE_AUTH_ENDPOINT=https://example.com/api/login

# OR supply a single valid email/password combination.
VITE_AUTH_EMAIL=admin@example.com
VITE_AUTH_PASSWORD=plain-text-password
# Optionally provide a SHA-256 hash instead of plain text.
# Generate with: echo -n "plain-text-password" | shasum -a 256
VITE_AUTH_PASSWORD_HASH=optionalsha256hex
```

Only one approach is required. If neither option is configured, users will see an “Authentication is not configured” message when attempting to sign in.

### EmailJS (required for form submissions)

The contact, careers, and get-started forms use EmailJS. Configure the service, public key, and template identifiers:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_CONTACT_TEMPLATE_ID=contact_template_id
VITE_EMAILJS_CAREERS_TEMPLATE_ID=careers_template_id
VITE_EMAILJS_GET_STARTED_TEMPLATE_ID=get_started_template_id
```

If a template variable is omitted, the fallback `template_xtkxvgr` is used. Supply all IDs to match your EmailJS dashboard.

## Running Linting & Tests

This project currently ships with ESLint. Execute `npm run lint` before committing changes. There are no automated tests yet; consider adding your preferred tooling (Vitest/Jest/Cypress) for additional coverage.

## Production Build & Hosting

1. Ensure environment variables are available in your hosting platform. For static hosts (Netlify, Vercel, Cloudflare Pages, etc.), add each `VITE_*` key via their dashboard.
2. Build the site locally to verify:
   ```bash
   npm run build
   npm run preview
   ```
3. Deploy the contents of the `dist/` directory to your host of choice.

### Deployment Tips

- For Vercel/Netlify: connect the GitHub repo and set the build command to `npm run build`, output directory to `dist`.
- For traditional hosting: upload `dist/` to your web server or CDN. Remember to enable SPA fallback routing so client-side routes (e.g., `/case-studies`, `/login`) resolve to `index.html`.
- Rotate EmailJS and auth credentials per environment (staging vs production).

## Troubleshooting

- **Login always fails** – confirm at least one auth configuration path is in place and that the email/password match. Clear local/session storage (`sixsoft.auth.user`) if credentials change.
- **Forms show an error toast** – verify EmailJS keys and template IDs. Use the EmailJS dashboard logs to inspect failed requests.
- **404s on refresh** – ensure your host rewrites unknown routes to `index.html`.

## Project Structure Highlights

- `src/pages` – top-level route components (home, services, careers, etc.).
- `src/components` – reusable UI and layout pieces (navbar, footer, sections).
- `src/context/auth-context.tsx` – lightweight auth state for the login flow.
- `src/lib/email.ts` – shared EmailJS helpers for the various forms.

Feel free to reach out to the 6soft team if you have any questions or need deployment assistance.
