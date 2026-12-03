# Dr. Danial Jafarlou
Bilingual, statically exported Next.js and Tailwind CSS physician profile. Persian is served at the root and English at /en/. The previous /fa/ address still works and points search engines to the root. Each language has dedicated services, physician biography and appointments pages under its language prefix. The Persian interface uses the bundled Vazirmatn variable font, licensed under the SIL Open Font License in src/app/fonts/OFL.txt.

## Edit the profile
Update `src/config/doctor.ts` for the name, specialty, location, content in both languages, contact details, portrait and logo. The same file holds the fellowship, appointment profiles and Instagram URL. A future admin service can supply this data at build time and trigger a rebuild after edits. Empty contact fields stay hidden. Images are local files in `public/images/`.

## Run and publish
Use Node.js 22 LTS and npm. Run `npm ci`, then `npm run dev` for a local preview. Run `npm run build` to generate the static site in `out/`. Upload the contents to a static host that serves directory index files.

The production URL is https://drdanialjafarlou.ir. The public/CNAME file preserves this domain on GitHub Pages. For a custom domain set `SITE_URL=https://your-domain.example npm run build` before uploading. This sets canonical URLs, language alternates, structured data, image URLs, sitemap and asset paths. For GitHub Pages, `npm run deploy` builds and pushes the export to the gh-pages branch. Select that branch as the Pages publishing source.
