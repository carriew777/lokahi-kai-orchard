# Lokahi Kai Orchard — Editable navigation

## What changed

The existing five header tabs can now be renamed and reordered in **Decap CMS → Website Pages → Site Settings / Navigation & Links → Navigation menu**. Drag entries into the desired order, edit the **Menu tab text**, and publish. The site loads `content/site.json` and updates the navigation on all five main pages, including the mobile menu. Each tab continues linking to its original page. This does not rename URLs, change page titles, or change footer links.

## Safe deployment

1. Create a fresh branch from the current GitHub `main` (e.g. `navigation-cms`).
2. Copy the files from this ZIP into that checkout, **but retain any newer content or CMS edits** since the source snapshot. Specifically, reconcile `content/site.json`, `admin/config.yml`, `site.js`, and the five HTML pages if they have changed on production. Do not overwrite newer owner edits.
3. Set `backend.branch: navigation-cms` in `admin/config.yml` **on the test branch only**.
4. Deploy this branch on the staging Netlify app and verify both desktop and mobile menus.
5. In staging CMS, change `Retreat & Stay` to `Stay`, reorder the tabs, publish, and confirm the navigation changes on all five pages and all links still work.
6. Revert the labels/order if desired; restore `backend.branch: main` on the test branch, then open a PR into `main`.
7. After merging, verify production CMS login, page navigation and publishing.

## Important

The repository address in `admin/config.yml` is the address from the source snapshot: `carriew777/lokahi-kai-orchard`. **If GitHub ownership has changed**, update this to the actual repository owner before testing. The Netlify project transfer alone does not change this address.

For safety, `site.js` ignores malformed navigation data and keeps the original HTML menu. Do not remove or duplicate navigation entries. This update does not require Netlify AI or a build step.
