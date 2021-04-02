# Mac &amp; Jac's

## Requirements

- Yarn
- Node.js (`v15+`)

## Architecture

- GitHub stores the sourcecode
- Netlify hosts the site (netlify-functions for Instagram generation and menu upload)
- DNS configured via CloudFlare
- [TailwindUI](https://tailwindui.com) components used for markup

## Development

Run `yarn dev`

## Production

Making a commit to GitHub (`main`) will automatically trigger a build and re-deploy on Netlify
