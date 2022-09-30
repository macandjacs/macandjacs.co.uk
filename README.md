# Mac &amp; Jac's

## Requirements

- Yarn
- Node.js (`v15+`)

## Architecture

- GitHub stores the sourcecode
- Netlify hosts the site (netlify-functions for authentication, instagram feed generation and menu upload)
- [TailwindUI](https://tailwindui.com) components used for markup

## Development

Run `yarn dev`.

A `netlify dev` process will setup the project - front-end compiled using `vitejs`, serverless functions use TypeScript.

Navigate to https://localhost:3000.

### Environment variables

`netlify-cli` takes care of retrieving the correct environment variables, which can be overwritten locally in a .env file.

These are required variables:

| Name            | Purpose                                                         |
| --------------- | --------------------------------------------------------------- |
| ADMIN_URI       | The admin URI (used by Instagram after auth-check)              |
| GITHUB_OWNER    | GH username of the mac-and-jacs repo                            |
| GITHUB_REPO     | GH repo name of the mac-and-jacs repo                           |
| GITHUB_TOKEN_ID | An id that identifies the GH access token in the token store    |
| IG_APP_ID       | The IG app id                                                   |
| IG_APP_SECRET   | The IG app secret                                               |
| IG_IFTTT_ID     | An id that is used to validate requests coming from IFTTT       |
| IG_REDIRECT_URI | A URI that is used to manage IG oauth handshakes                |
| IG_TOKEN_ID     | An id that identifies the IG long-life token in the token store |
| IG_USERNAME     | The username of the instagram feed (without the '@')            |
| PROJECT_ID      | An id that identifies this project in the token store           |
| TOKEN_STORE_API | URI of the token store                                          |

### Menu Upload

Menu's are uploaded using `react-dropzone` and processed as a binary file, however the GitHub API doesn't appear to support this encoding so the file is pushed as a base-64 encoded string instead.

There's a build step that converts the b64 version (`/src/static/menu.b64.pdf`) into the binary version (`/src/static/menu.pdf`), which is also triggered by a git `post-merge` hook for development purposes so the developer can always see the latest menu (after a `git pull`).

## Production

Making a commit to GitHub (`main`) will automatically trigger a build and re-deploy on Netlify.

Uploading a menu, refreshing the access token associated with Instagram or receiving a request from IFTTT will all generate a new build.

A build and re-deployment only takes a couple of minutes, but for this reason, you should keep in mind that you might not see changes reflected on the site instantly.

### Administration

Available at: `/admin/` _(note: the trailing slash is required)_

Authentication is handled using Neflify Identity.

Set the URL to `http://localhost:8888` in the 'Development Settings' modal on first use.

### Instagram

Pressing the 'fetch latest photos' button will attempt to use an existing long-life token stored in the token store.

If one doesn't exist or has expired, the user will need to sign-in to Instagram and approve the connection to the website. This should only be done from the Mac and Jac's feed, else you'll see photos from the wrong account.

Once the oauth handshake has been completed, a short-life token is generated, which is swapped for a long-life token. These are stored in the token store and last for 60 days. Each request to the Instagram API will refresh the token (extending the token life). This will occur as a result of either pressing the button, or receiving an IFTTT request.

When the posts have been updated, thumbnails are generated and uploaded as base64-encoded strings to `/src/static/instagram.json` via the GitHub API, which will trigger a new build and deployment.
