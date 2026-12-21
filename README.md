# Ismail Jewellers Website

Plain HTML, CSS and JavaScript. No build step, no backend, nothing to install.

## Files
- `index.html` page content
- `css/style.css` design
- `js/config.js` **shop details: phones, hours, address, Instagram, rates**
- `js/products.js` **all products, one line each**
- `js/app.js` site code (no edits needed)
- `images/` one folder per category: `gold`, `silver`, `bridal`, `rings`, `bangles`, `daily-wear`, `necklaces`, `earrings`, `chains`, plus `site` for the home-page and bridal-section photos
- `tools/prepare_images.py` converts phone photos to website-ready WebP (`pip install pillow`, then `python3 tools/prepare_images.py`)

## Everyday updates (all in `js/config.js` or `js/products.js`)
- **Add a product:** copy one line in `PRODUCTS`, give it a new unique `id`, name, weight and image path.
- **Remove a product:** delete its line.
- **Add or change a photo:** drop the photo in the matching `images/<category>/` folder, named after the SKU in lowercase (e.g. `ij-gd-003.jpg`), run `python3 tools/prepare_images.py`, and make sure the product's `image` path matches. The script also lists products still missing a photo.
- **Change weight:** edit `weight`.
- **Phone numbers, hours, address, WhatsApp:** edit `CONFIG`. WhatsApp number is digits only, with country code.
- **Instagram:** paste the full link into `CONFIG.instagram` and the button appears.
- **Google Maps:** once the shop's verified location is available, paste its embed URL into `CONFIG.mapsEmbed`.
- **Page text:** edit `index.html`. Telugu text is added through `I18N` here.

## Sharing one design
Each design has a preview page, for example `https://your-site/share/IJ-GD-001.html`.
Opening it takes the customer straight to that design. In WhatsApp, the link preview shows that design's photo, name and weight.
Customers get this link from the **Share this design** button. A category link also works: `?cat=Bridal`.

**Whenever you add or change products, regenerate the preview pages** (needs Python 3, no other install):

    python3 tools/make_share_pages.py https://yourdomain.com/

Then upload the updated `share/` folder. Until the real domain is set, previews use the placeholder address and won't show photos in chats.

## Other settings
- **Live market reference:** a line showing international gold and silver prices in rupees (from Gold-API.com and open.er-api.com, no key needed). It is a reference only, not the shop's rate. Set `liveRates: false` in `js/config.js` to turn it off. If the services are down, the line hides itself.
- **Today's rate line:** fill `CONFIG.rates` here. Leave it empty to hide the strip.
- **Enquiry list:** customers can tap "Add to list" on several designs and send them in one WhatsApp message.
- **Photos:** until real photos are added, pieces show "Photo coming soon" with a "Sample image" tag.

## Before going live
1. Replace `YOUR-DOMAIN` in `index.html`, `robots.txt`, `sitemap.xml`.
2. Set `CONFIG.siteUrl` in `js/config.js` or `js/products.js` to your final address.
3. Replace the sample photos with real photos of shop stock. Samples show a "Sample image" tag until then.
4. Confirm purity or certification wording with the owner before adding any claim.

See `DEPLOYMENT.md` for hosting steps.

## If a change does not show on the live site
GitHub Pages and browsers keep old copies for a few minutes. In `index.html` the CSS and JS links end with `?v=...`. Change that value (any new text) when you update files, so visitors always get the new version. Also check the file on GitHub itself: open `js/products.js` and confirm it contains the new text.
