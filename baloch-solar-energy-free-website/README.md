# Baloch Solar Energy — Free Website + Blog

A free, fast one-page business website with a blog and a simple admin panel,
built with [Eleventy](https://www.11ty.dev/) and
[Decap CMS](https://decapcms.org/), hosted free on
[Netlify](https://www.netlify.com/) with code stored on GitHub.

- **Homepage:** one-page design — hero, about, services, products, why choose
  us, latest blog articles, contact/quote form, map and footer.
- **Blog:** Markdown articles in `src/blog/`, written and published from the
  admin panel at `/admin` (Netlify Identity + Git Gateway).
- **Quote form:** Netlify Forms — submissions appear in the Netlify dashboard
  under **Forms** and can be emailed to the owner.
- **SEO:** unique titles/meta descriptions, canonical URLs, Open Graph tags,
  LocalBusiness/Organization/WebSite/Article/Breadcrumb schema, auto
  `sitemap.xml`, `robots.txt` and RSS feed at `/feed.xml`.

## Quick start (local)

```bash
npm install
npm start        # preview at http://localhost:8080
npm run build    # production build into _site/
```

## Deploy free on Netlify

1. Push this folder to a GitHub repository (branch `main`).
2. In Netlify: **Add new site → Import an existing project → GitHub**, pick
   the repository. Build command `npm run build`, publish directory `_site`
   (already set in `netlify.toml`).
3. After the first deploy, note your site address, e.g.
   `https://baloch-solar-energy.netlify.app`. If the subdomain is different,
   update `url` in `src/_data/site.json` (or in the admin panel under
   **Website Settings**) so canonical URLs and the sitemap are correct.
4. In Netlify: **Site configuration → Identity → Enable Identity**, then
   **Services → Git Gateway → Enable Git Gateway**.
5. **Identity → Invite users** — invite the owner's email. She sets a password
   from the invite email and logs in at `https://YOUR-SITE.netlify.app/admin`
   to write and publish blog articles.
6. **Forms** in the Netlify dashboard shows quote requests. Add an email
   notification under **Site configuration → Forms → Form notifications**.
7. Submit `https://YOUR-SITE.netlify.app/sitemap.xml` in Google Search
   Console.

## Writing a blog article

Log in at `/admin` → **Blog Articles → New Blog Article**. Fill the title,
meta description, category, tags, featured image and content, keep
**Draft** ON while writing, then turn it OFF and publish. The website
rebuilds automatically on Netlify within a minute or two.

## Later: custom domain or WordPress

- **Custom domain on Netlify:** buy a domain, add it under
  **Domain management**, update `url` in `src/_data/site.json`, and resubmit
  the sitemap in Search Console.
- **Move to WordPress:** blog articles are plain Markdown files in
  `src/blog/`, so content can be copied into WordPress posts; keep the same
  URLs (`/blog/article-slug/`) or add redirects to protect SEO.

## Business details

Phone/WhatsApp +92 341 6464678 · Pul Piyare Wali, Dera Ghazi Khan,
Punjab, Pakistan 32200 · Open 24 hours.
Edit these any time in the admin panel under **Website Settings**.
