# AI ToolVerse — AI Tools Discovery Platform

**AI ToolVerse** is a free, open, client-side AI tools discovery platform built with **React + Vite + Tailwind CSS v4 + Lucide React**. It requires **no login, no backend, no database, and no Node.js server** in production. The static `dist/` folder deploys directly to **Bluehost shared hosting**.

---

## Features

- **61 Real AI Tools** across **12 curated categories** in a single centralized dataset (`src/data/tools.js`)
- **Zero Login / Zero Backend**: Everything works in the browser; bookmarks and theme preferences persist via `LocalStorage`
- **Instant Search Experience**: Live dropdown matches, keyboard shortcuts (`/` or `Cmd/Ctrl+K`), arrow-key navigation, suggested searches, and popular categories
- **Combined Filtering & Sorting**: Search + Category + Pricing (`Free`, `Freemium`, `Paid`) + Sort (`Most Popular`, `Recently Added`, `A–Z`, `Z–A`) synced to URL query parameters
- **Dedicated Pages**: Home, Explore Tools, Categories (hub + individual category pages), Tool Details (features, use cases, honest pricing notes, related tools), Bookmarks (with inline clear confirmation), About (with third-party disclaimer), and custom 404 page
- **Dark Default + Light Theme Switcher**: Persisted cleanly with flash-prevention script in `index.html`
- **Toast Notifications, Loading Skeletons, Scroll-to-Top, Responsive Mobile Drawer & Filter Sheet**
- **SEO & Hosting Ready**: Dynamic page titles/meta/Open Graph tags, `favicon.svg`, `og-image.svg`, `robots.txt`, `sitemap.xml`, and Apache `.htaccess` SPA fallback

---

## Project Structure

```text
ai-toolverse/
├── public/
│   ├── .htaccess          # Apache SPA routing fallback, GZIP & caching for Bluehost
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── hero-visual.jpg
│   ├── components/
│   │   ├── CategoryCard.jsx
│   │   ├── CategoryIcon.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FilterSidebar.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Toast.jsx
│   │   ├── ToolCard.jsx
│   │   ├── ToolCardSkeleton.jsx
│   │   └── ToolLogo.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── data/
│   │   ├── categories.js  # All 12 category definitions
│   │   └── tools.js       # Centralized dataset (61 real AI tools)
│   ├── hooks/
│   │   ├── useBookmarks.js
│   │   ├── useSEO.js
│   │   ├── useTheme.js
│   │   └── useToast.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Bookmarks.jsx
│   │   ├── Categories.jsx
│   │   ├── Explore.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── ToolDetails.jsx
│   ├── utils/
│   │   ├── constants.js
│   │   ├── filterTools.js
│   │   └── formatters.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or newer (LTS recommended)

### 1. Install dependencies
```bash
npm install
```

### 2. Run the local development server
```bash
npm run dev
```
Open the URL shown in your terminal (usually `http://localhost:5173`).

### 3. Build for production
```bash
npm run build
```
This creates a completely static production bundle inside the **`dist/`** folder.

### 4. Preview the production build locally (optional)
```bash
npm run preview
```

---

## Updating Your Domain in SEO Files (Before Deploying)

Open `public/robots.txt` and `public/sitemap.xml` and replace `https://example.com` with your real Bluehost domain (for example, `https://yourdomain.com`), then re-run `npm run build`.

---

## Step-by-Step Bluehost Shared Hosting Deployment Guide

Bluehost shared hosting serves static HTML/CSS/JS files using Apache. **No Node.js server needs to run on Bluehost.**

### Step 1: Build the website on your computer
In the project folder, run:
```bash
npm run build
```

### Step 2: Locate the `dist/` folder
Inside `ai-toolverse/`, open the newly generated **`dist/`** folder. Inside you should see:
- `index.html`
- `.htaccess` *(Note: dotfiles are hidden by default on some computers — make sure hidden files are visible!)*
- `assets/` (JavaScript, CSS, and optimized image bundles)
- `favicon.svg`
- `og-image.svg`
- `robots.txt`
- `sitemap.xml`

> **Tip:** Select the **contents inside** `dist/` (not the `dist` folder itself) when zipping or uploading.

### Step 3: Upload to Bluehost `public_html`
1. Log in to your **Bluehost Account Dashboard**.
2. Go to **Websites** → select your site → open **File Manager** (or click **cPanel** → **File Manager**).
3. In the top-right corner of File Manager, click **Settings** and check **"Show Hidden Files (dotfiles)"**, then click **Save**. *(Crucial so `.htaccess` is visible and uploaded!)*
4. Navigate to the **`public_html`** folder.
   - If you are hosting a fresh site, delete or back up any old placeholder files like `default.html`.
   - If you are deploying to an **addon domain**, open that domain's document root folder instead.
5. On your computer, zip everything **inside** `dist/` (making sure `.htaccess` is included inside the zip) into `site.zip`.
6. In Bluehost File Manager, click **Upload**, upload `site.zip` into `public_html`, then right-click `site.zip` → **Extract**.
7. Verify `index.html`, `.htaccess`, and `assets/` sit directly inside `public_html/` (not inside `public_html/dist/`).
8. Delete `site.zip` after extracting.

### Step 4: Configure your domain
- If your domain is registered with Bluehost, it usually points to `public_html` automatically.
- If your domain is registered elsewhere (Namecheap, Cloudflare, GoDaddy, etc.), point its DNS `A` record to your Bluehost server IP (shown in Bluehost → Hosting/Domains details) or update nameservers to Bluehost's nameservers.

### Step 5: Enable HTTPS (Free SSL Certificate)
1. In Bluehost Dashboard, open **Websites** → **Security** (or **cPanel** → **SSL/TLS Status**).
2. Enable the **Free SSL Certificate (Let's Encrypt)** for your domain and wait for it to show as **Active**.
3. Turn on **Force HTTPS** (or add a redirect rule in Bluehost's SSL settings) so all `http://` visits automatically upgrade to `https://`.

### Step 6: Verify direct refreshes & routes
Visit these URLs directly in your browser and press Refresh (`F5` / `Cmd+R`):
- `https://yourdomain.com/`
- `https://yourdomain.com/explore`
- `https://yourdomain.com/categories/ai-coding`
- `https://yourdomain.com/tools/chatgpt`
- `https://yourdomain.com/bookmarks`
- `https://yourdomain.com/about`
- `https://yourdomain.com/nonexistent-page` *(should show the custom 404 page)*

---

## Troubleshooting Common Deployment Issues

| Problem | Fix |
|---|---|
| **404 error when refreshing `/explore` or `/tools/chatgpt`** | Make sure `.htaccess` was uploaded directly into `public_html/` (turn on *Show Hidden Files* in File Manager). Confirm `mod_rewrite` is enabled (it is enabled by default on Bluehost). |
| **Blank white page after upload** | Open browser DevTools → Console. Usually caused by uploading the `dist` folder itself (`public_html/dist/index.html`) instead of extracting its contents directly into `public_html/`. |
| **Old version still shows up** | Hard-refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`). `index.html` is configured with zero-second cache in `.htaccess`, while hashed JS/CSS files update automatically on each build. |
| **Deploying inside a subfolder** (e.g. `yourdomain.com/tools/`) | Set `base: '/tools/'` in `vite.config.js`, change `RewriteBase /` to `RewriteBase /tools/` and `/index.html` to `/tools/index.html` in `public/.htaccess`, and update `BrowserRouter` to `<BrowserRouter basename="/tools">` in `src/App.jsx` before building. |
| **`.htaccess` causes a 500 Internal Server Error** | Temporarily remove the `<IfModule mod_headers.c>` or `<IfModule mod_expires.c>` block in `.htaccess` and re-test; keep the `<IfModule mod_rewrite.c>` block intact for SPA routing. |
| **Bookmarks disappeared** | Bookmarks are stored per-origin in `LocalStorage` (`http://` vs `https://`, or `www.` vs non-`www.` have separate storage). Always use one canonical `https://` URL. |

---

## Adding or Updating AI Tools

All tools live in a single file: **`src/data/tools.js`**. To add a new tool, copy an existing entry, assign a unique `id`, valid `category` ID from `src/data/categories.js`, accurate official `url`, honest `pricing` (`'Free'`, `'Freemium'`, or `'Paid'`), `addedDate` (`YYYY-MM-DD`), and static `popularity` score (1–100). Re-run `npm run build` and upload the updated `dist/` contents.

---

## Known Limitations

- **No cross-device bookmark sync**: Because there are no accounts or backend database, bookmarks remain local to the browser/device where they were saved.
- **Static pricing & dataset**: Pricing labels reflect publicly available plans at curation time; third-party vendors frequently adjust free tiers and prices. Tools flagged with `pricingNeedsVerification` display an explicit reminder to verify on the vendor's official site.
- **Static popularity score**: The "Most Popular" sort uses editorial curation scores stored inside `src/data/tools.js`, not live traffic analytics.
- **Sitemap domain placeholder**: Update `https://example.com` in `public/robots.txt` and `public/sitemap.xml` to your live domain before submitting to search engines.

---

## Disclaimer

AI ToolVerse is an independent directory. All listed product names, trademarks, and external services belong to their respective owners and are governed by their own pricing, terms of service, and privacy policies.
