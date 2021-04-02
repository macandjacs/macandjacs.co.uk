require('dotenv').config();

const InstagramBasicDisplayApi = require('instagram-basic-display');

type InstagramMedia = {
  caption: string;
  id: string;
  media_url: string;
  permalink: string;
  timestamp: string;
  username: string;
} & (InstagramCarousel | InstagramImage | InstagramVideo);

interface InstagramVideo {
  media_type: 'VIDEO';
  thumbnail_url: string;
}

interface InstagramCarousel {
  media_type: 'CAROUSEL_ALBUM';
}

interface InstagramImage {
  media_type: 'IMAGE';
}

interface InstagramResponse {
  data: InstagramMedia[];
}

const MAX_IMAGES = 9;

const { IG_APP_ID, IG_APP_SECRET, IG_REDIRECT_URI } = process.env;

const ig = new InstagramBasicDisplayApi({
  appId: IG_APP_ID,
  appSecret: IG_APP_SECRET,
  redirectUri: IG_REDIRECT_URI
});

async function authenticate() {
  try {
    // open popup for user to confirm
    console.log(ig.authorizationUrl);

    // todo: server will retrieve code from query params and pass it on, we'd parse it from JSON body here
    const code =
      'AQDnOFeCdQrd6y5KkdFF9r07GTIsbMCLnxE70gmPyrxEZsOG6LoFt2oh2PJGtGQxVwABxz1atNFqYfmnoFYS3Wl6VOO9nEFvqvxGW_q5PDwzJJFjwpFb5AAt9_k3oc4JcR6apxHD_3JeEnAnsvMQelroYgF1FNEq2CgQ3CXiGrsCCZYM4OnrJpeyKW6E1Wna5ox8NrOEnjxcvBsN3AGDcP5TMh4YBKUrw7vtDVZ_mfvIUA#_';

    // swap the code for a short-life access token
    const oauthData = await ig.retrieveToken(code);

    const accessToken = oauthData.access_token;

    // swap short-life token for 60-day access token
    const { access_token: longLifeToken } = await ig.retrieveLongLivedToken(accessToken);

    await cacheAccessToken(longLifeToken);

    return longLifeToken;
  } catch (err) {
    console.error('Unable to continue. Not authenticated');
    throw err;
  }
}

async function cacheAccessToken(longLifeToken: string) {
  // todo: write to storage / env
}

async function cacheFeed() {
  let longLifeToken = await fetchAccessToken();

  if (typeof longLifeToken === 'undefined') {
    longLifeToken = await authenticate();
  }

  // store this token, lasts for 60 days
  const igData: InstagramResponse = await ig.retrieveUserMedia(longLifeToken, MAX_IMAGES);

  for (const media of igData.data) {
    const image = (media as InstagramVideo).thumbnail_url ? (media as InstagramVideo).thumbnail_url : media.media_url;

    const item = { caption: media.caption, image };

    console.log(item);
  }

  // todo: write images to github
}

async function fetchAccessToken() {
  try {
    // todo: read long life token from file / env

    const longLifeToken =
      'IGQVJXdTk2alVBRVlvWXRENGtPUXl6a1pEaTFZAS3V2dFFOZA1VMaHh2b3gyeUJWVzNiV2lia2xhMHZAJVW90cndBOUZArTGZAiNFFYM3Nuc2hBTVBwaTRoaWtqdFo1NjVLOElnQXM5UGF3';

    // refresh existing token
    const { access_token: refreshedToken } = await ig.refreshLongLivedToken(longLifeToken);

    return refreshedToken;
  } catch (err) {
    console.error('Unable to fetch or refresh long-life access token', err.message);
  }
}

// todo: this could be called via a cronjob
cacheFeed();
