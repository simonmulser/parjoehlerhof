# Parjöhlerhof website

Static site in German and Italian, built with gulp.

## Build and deploy

- Use Yarn 1.x (`npm install -g yarn`). Run `yarn install` after every pull, because outdated packages can break the build.
- Build with `npx gulp`. The output goes to `dist/`, which is not committed.
- Do not commit `yarn.lock` changes that only rewrite download URLs.
- Netlify builds a preview for every pull request. Merging to `master` publishes the live site.
- Keep each pull request to one topic.

## Content

- Pages are in `templates/`, texts in `languages/de` and `languages/it`. Always update both languages.
- The imprint stays in German for legal reasons. Do not translate or reword it.
- `backup/` holds old copies of the site. Do not edit it.
- Give images `width` and `height`, so the page does not shift. Remove Photoshop metadata, but keep the photographer's credit.
- Load nothing from other companies without a click, such as maps or videos (see `drive.tpl.html`). Do not add Google Fonts or Font Awesome: fonts are self-hosted, Latin characters only.

## Styles

- Load `main.css` in the head, or the page jumps while loading.
- Define shared styles once, not per page. Buttons are in the "Button" section of `main.scss`, with variants such as `.button.outline`.
- In Sass, use `@use` and the `sass:*` modules, not `@import` or global functions like `mix()`. Names starting with `_` or `-` are private to their file.

## gulpfile.js

- Keep `encoding: false` in the `images`, `favicon`, `fonts` and `css` tasks, or gulp 5 damages the images and fonts without an error.
- CSS file names contain a hash. After a CSS change, run `css`, `pages` and `revReplace` in that order. After a page change, run `pages` and `revReplace`. Otherwise the pages lose their styles or keep the old ones.

## Before merging

- If a change should not affect the site, `dist/` must be identical before and after. Compare with `npx gulp build`, because `npx gulp` leaves old CSS files behind.
- Check the pages in a browser, in both languages, on mobile and desktop. Lighthouse does not notice missing icons.
- Run Lighthouse. On Netlify previews, ignore the lower SEO and Best Practices scores, which Netlify causes.
