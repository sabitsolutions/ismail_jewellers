# Deployment (GitHub Pages)

## Upload
1. Create a GitHub account and a new **public** repository, for example `ismail-jewellers`.
2. Click **Add file > Upload files** and drag in everything inside this folder (keep the `images` folder).
3. Commit.

## Turn on hosting
1. Repository **Settings > Pages**.
2. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. After a minute the site is live at `https://USERNAME.github.io/ismail-jewellers/`. HTTPS is on by default.

All paths in the site are relative, so it works under that sub-folder address.

## Custom domain later
1. Buy the domain, then in Pages enter it under **Custom domain**.
2. At the domain registrar add the DNS records GitHub lists (A records, or a CNAME for `www`).
3. Tick **Enforce HTTPS**.
4. Update `YOUR-DOMAIN` in `index.html`, `robots.txt`, `sitemap.xml`, and set `CONFIG.siteUrl` here.

Old `github.io` links keep redirecting to the domain, and `?item=` share links keep working.

## Checklist before sharing publicly
- [ ] Every menu link scrolls to its section; hamburger opens and closes
- [ ] Search by name and by SKU; category chips; empty-search message
- [ ] Each product's WhatsApp button opens chat with the filled message
- [ ] Phone numbers call; directions open Maps; map loads
- [ ] Open a design, then Esc, arrow keys, previous/next, Share
- [ ] Open `?item=IJ-GD-002` directly and confirm it opens that design
- [ ] Rename an image file to test the "Sample image" fallback
- [ ] Check at 360, 390, 768, 1024 and 1440 px wide
- [ ] Tab through the page; focus is always visible
- [ ] No red errors in the browser console
