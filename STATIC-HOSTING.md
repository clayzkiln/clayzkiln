# Clayz Kiln static hosting

Live site: https://clayzkiln-pottery.onrender.com

Render static service: srv-dcmm1tuq1p3s73do0d1g
Build: npm ci && npm run build
Publish directory: dist

The storefront is prerendered and served from Render CDN. No visitor request depends on a server or pricing API. Galleries, filters and the opt-in carousel run in the browser.

Prices are sanitized from the existing studio at build time. If the studio is unavailable, the last saved public/catalog.json is retained. After changing prices in the studio, redeploy the static site to publish them. Newly added collection prices can also be set in public/catalog.json; update the studio integration before relying on it for new collection IDs.

The existing Node service remains available for old links. Do not remove it until links and search indexing have migrated.
