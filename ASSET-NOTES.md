# Tripzap project assets

The `public/tripzap-assets/source/` folders retain the locally saved CSS, JavaScript, fonts, and images that accompany the Tripzap template pages. The React components use these assets to preserve the reference layout.

Shared images are referenced from `/tripzap-assets/`. The Home 1 hero and the demo video are local. The local video file is `public/videos/yacht-intro.mp4` and is opened through a Bootstrap modal.

Some legacy template styles still reference hosted image/font URLs that were not present in the downloaded source assets. Those optional theme decorations may require an internet connection. Bootstrap CSS and Bootstrap JavaScript are imported from the npm dependency and do not use a CDN.

## Perbaikan ikon dan peta

- `public/tripzap-assets/icon-fallbacks.css` menyediakan ikon SVG lokal sebagai pengganti font ikon template yang tidak tersedia. File ini dimuat setelah CSS halaman agar ikon di header, sidebar, kartu, blog, footer, dan halaman lain tetap terlihat.
- Peta pada halaman Contact menggunakan embed OpenStreetMap untuk lokasi London Eye, sehingga tidak bergantung pada file snapshot Google Maps yang tidak lengkap atau API key.
