# Parjöhlerhof website

Static site in German and Italian, built with gulp.

## Build and deploy

- Install with `yarn install`, build with `npx gulp`. The output goes to `dist/`, which is not committed.
- Netlify builds a preview for every pull request. Merging to `master` publishes the live site.
- Keep each pull request to one topic.

## Where things are

- Pages are in `templates/`, texts in `languages/de` and `languages/it`. Always update both languages.
- The imprint stays in German for legal reasons. Do not translate or reword it.
- `backup/` holds old copies of the site. Do not edit it.

## Pitfalls

- Load `main.css` in the head. At the end of the body, the page jumps while loading.
- Give images `width` and `height`, so the page does not shift when they load.
- Fonts are self-hosted and cover Latin characters only. Do not add Google Fonts or Font Awesome.
- Keep `rebase: false` in `cleanCSS`. Without it, the photo gallery icons are not found.
- Use Unix line endings (LF).

## Before merging

- Check the pages in a browser, in both languages, on mobile and desktop. Lighthouse does not notice missing icons.
- Run Lighthouse. On Netlify previews, ignore the lower SEO and Best Practices scores: Netlify blocks previews from search engines and adds a toolbar.
