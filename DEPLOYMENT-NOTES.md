# Lokahi Kai Orchard — redesign based on lokahi-kai-orchard-redesign(1).zip

This package preserves the supplied site’s layout, typography, and core pages, adds Work Trade, combines Retreats with Stay, and updates the photo gallery.

## Deployment
1. Upload the contents of this folder to the `website-v2` branch of `carriew777/lokahi-kai-orchard` (not a nested folder).
2. Ensure files that were removed are deleted in that branch if you want a clean repository.
3. Preview the Netlify branch deployment before merging.
4. Check images, mobile navigation, external links, and `/admin/`.

## CMS
The original uploaded ZIP did not contain Decap. This package adds `admin/` and `content/home.json` and hooks the homepage headline/background image to that file. The Decap GitHub backend is configured to `main`, so DO NOT publish CMS changes from the branch preview: it would write to `main`. Test CMS editing on staging after merging or use a temporary branch-specific CMS config.

## Privacy
Review photo permissions before public deployment, especially images showing children and community members.
