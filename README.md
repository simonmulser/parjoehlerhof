# Parjöhlerhof website

The website of the Parjöhlerhof in Villanders: <https://www.parjoehlerhof.it>

## How to build the website

1) Run `yarn install`
2) Run `npx gulp`. The result is in `dist/`.

## How to deploy the website

Netlify deploys the website automatically:

- Every pull request gets its own preview. The link is in the checks of the pull request.
- Merging to `master` publishes the live website.

Notes for coding agents are in [AGENTS.md](AGENTS.md).
