# MoxieSyntax

Personal portfolio of Melissa R. Spiegel. A static, multi-page Vite site built with Lit, MDUI and Bootstrap's grid. **No WordPress hosting, database, or PHP service is required in production.**

The original charcoal/lime portfolio styling and PDF Studio artwork have been adapted from the earlier Spiegel homepage package. MoxieSyntax is intentionally a subtle site brand; Melissa is the primary identity.

## 1. Get started on your Mac

Requirements: Node.js 24 (Node 26 should also work) and pnpm 11.25.0. The project contains a lockfile and a package manager version.

```bash
cd moxiesyntax
pnpm install --frozen-lockfile
pnpm dev


pnpm approve-builds esbuild
pnpm install
pnpm dev
```

Open the URL printed by Vite, normally http://localhost:5173. No .env file is necessary to run or deploy.

If you need the pinned package manager version, use `npm install -g pnpm@11.25.0`.

## 2. Pages and files

| Path | Purpose |
| --- | --- |
| `index.html` | Full portfolio: projects, experience, expertise, about and contact |
| `ui-gallery/index.html` | MDUI demo gallery with scoped theme generator and light/dark controls |
| `blog/index.html` | Engineering journal, backed by exported public post JSON |
| `documentation/index.html` | Component documentation and examples |
| `src/components/site-shell.ts` | Shared header, mobile navigation and footer |
| `src/components/gallery.ts` | Interactive MDUI component playground |
| `src/components/journal.ts` | Safe text-only journal rendering |
| `src/styles/global.css` | Shared design tokens, header/footer and layout |
| `src/styles/portfolio.css` | Original portfolio styling |
| `public/images/` | Local project artwork |
| `public/content/posts.json` | Public content snapshot |
| `scripts/sync-wordpress.mjs` | Local WordPress published-post exporter |
| `vercel.json` | Vercel build settings |
| `.github/workflows/ci.yml` | Type checking, unit tests, production build and browser/axe checks |

The homepage uses semantic, prebuilt HTML for SEO and Lit/MDUI for interactive and reusable UI. Bootstrap is grid-only (no Bootstrap JS or general component styles). The gallery theme is deliberately scoped so the portfolio stays charcoal/lime.

## 3. Local WordPress as a private CMS (optional)

Start your site in the Local application. Run the exporter from this repository:

```bash
pnpm content:sync http://wordpress-ui.local
```

Replace the URL with your actual Local site domain. Or copy `.env.example` to `.env` and set `WP_URL`.

The script queries the WordPress REST API on your Mac, retrieves published posts across pages, skips password-protected entries, and exports their titles and text into `public/content/posts.json`. It intentionally converts HTML to plain text and excludes images, hyperlinks, drafts, and page templates from the automated export. Review the JSON before publishing it; everything in `public/` is public. For richly formatted content or featured media, add reviewed assets and content explicitly in this repository.

The homepage is already prebuilt from your previous portfolio design, and WordPress can remain offline when Vercel builds or serves the website. No live REST call to Local is made by a visitor. To refresh posts: export again, review, commit, push.

**Security:** Every Vite variable starting with `VITE_` is public. Never put authentication tokens in it, public files, or client JavaScript. This starter does not need API keys or credentials. Do not commit WordPress databases, backups or private uploads.

## 4. Verify

```bash
pnpm typecheck
pnpm test
pnpm build
pnpm preview
# In a separate terminal for browser checks:
pnpm exec playwright install chromium
pnpm test:e2e
```

CI runs these quality checks on GitHub. The automated accessibility check is not a full WCAG compliance audit. Manually verify keyboard navigation, text scaling, mobile layouts and screen reader output.

## 5. Publish a new GitHub repository

Do NOT run these inside the WordPress theme folder. Run them inside the extracted `moxiesyntax` directory.

```bash
git init -b main
git add .
git commit -m "chore: scaffold MoxieSyntax portfolio"
gh repo create moxiesyntax --private --source=. --remote=origin --push
```

If you already created the repo, instead use:

```bash
git remote add origin https://github.com/melissaspiegel/moxiesyntax.git
git push -u origin main
```

Choose public vs private intentionally after reviewing your portfolio, exported content, and contact information. You do not need to commit `dist/` or `node_modules/`.

## 6. Deploy on Vercel

1. Import the new GitHub repository in Vercel (New Project).
2. Framework: **Vite**. Root directory: repo root. Build: `pnpm build`. Output: `dist`. Install: default pnpm using the lockfile. Select Node 24 or a supported version matching the project's engines.
3. Deploy and test the *.vercel.app URL. All four pages should work directly, including a reload on each subpage.
4. Add `moxiesyntax.com` and `www.moxiesyntax.com` under the project's Settings → Domains. Choose your preferred primary domain.
5. In GoDaddy DNS, replace only the WP Engine A records (both @ and www) with the exact records Vercel displays. Usually an A record for @ and a CNAME for www. Keep GoDaddy NS/SOA, unrelated TXT, email MX and DMARC records. Remove the old WP Engine verification TXT if no longer needed.
6. Wait for Vercel to show valid configuration and HTTPS. Verify both URLs before canceling your old hosting plan. Keep local WordPress and a tested full backup.

No DNS change, GitHub repository creation, or deployment occurs automatically when you unzip this archive.

## 7. Before going live

Review the biographical details, job history, claims about your work and project statuses (adapted from the earlier preview, not independently verified). Confirm you are comfortable publishing your contact email. The site contains no employer source code or internal data. CPACC is described as previously earned, not an active credential. Replace the journal snapshot with your own actual public content when ready. Check all external links and review Vercel terms/plan eligibility if you use the site commercially.
