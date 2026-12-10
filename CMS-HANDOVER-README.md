# Lokahi Kai Orchard — Full-Site Decap CMS

This update was built from the current `main` branch ZIP supplied by the site maintainer. The existing design and HTML pages are preserved.

## Owner workflow
1. Visit `/admin/` and sign in with an authorized GitHub account.
2. Open **Website Pages** and choose Homepage, Retreat & Stay, Work Trade, The Orchard, Gallery, Site Settings, or Gallery Photos.
3. Edit headings, paragraphs, and photos; publish changes. Netlify deploys the GitHub commit automatically.
4. For gallery additions, use **Gallery Photos**. Upload a photograph, choose its category, and provide a caption and alt text.

## Technical notes
- Content lives in `content/*.json`. The browser loads it via `site.js` and updates matching `data-cms-*` elements.
- The HTML itself remains a fallback if content files cannot load. This avoids a blank site during an outage.
- New photos uploaded through Decap go into `assets/`. Use optimized web-sized images.
- All main-page headings, descriptive paragraphs, page images and hero backgrounds are editable; navigation/layout and CSS are developer-controlled.
- Gallery photo entries are editable, reorderable, removable, and addable.
- Airbnb and Worldpackers URLs are editable in Site Settings and applied across the site.
- Some older, unlinked HTML pages remain in the repository as historical files; only the five pages linked from the current navigation are converted.
- Editing the CMS does not edit the raw HTML fallback or social preview metadata. A developer should update those when making permanent SEO or structural changes.
- The gallery lightbox uses delegated clicks to support newly added CMS photos.
- The Netlify staging project should deploy a new branch, and `admin/config.yml` must target that branch for testing. Set it back to `main` before merging.

## Safe deployment
1. Create branch `full-site-cms` from `main` in GitHub Desktop.
2. Copy these updated files into that branch, preserving existing `.git` and not adding an extra enclosing folder.
3. Commit and push. Test on a Netlify branch preview or staging site.
4. In staging, test text, photo, gallery add/remove, and booking URL edits, then revert test changes.
5. Ensure `admin/config.yml` points to `main` before merging.
6. Merge only after testing.
