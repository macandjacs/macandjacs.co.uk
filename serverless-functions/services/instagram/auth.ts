import { getToken, replaceToken } from '@serverless/lib/token-store';
import { InstagramUserResponse } from './types';

interface AuthenticateProps {
  code: string;
  ig: InstagramBasicDisplayApi;
}

interface FetchAccessTokenProps {
  ig: InstagramBasicDisplayApi;
}

interface HasValidAccessTokenProps {
  ig: InstagramBasicDisplayApi;
}

async function cacheAccessToken(longLifeToken: string) {
  const { IG_TOKEN_ID: tokenId } = process.env;

  if (!tokenId) {
    throw new Error('instagram.auth misconfigured: cacheAccessToken missing env vars');
  }

  await replaceToken({ tokenId, token: longLifeToken });
}

export async function authenticate({ code, ig }: AuthenticateProps) {
  try {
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

export async function fetchAccessToken({ ig }: FetchAccessTokenProps) {
  try {
    const { IG_TOKEN_ID: tokenId } = process.env;

    if (!tokenId) {
      throw new Error('instagram.auth misconfigured: fetchAccessToken missing env vars');
    }

    const longLifeToken = await getToken({ tokenId });

    if (!longLifeToken) {
      return;
    }

    const { username } = (await ig.retrieveUserNode(longLifeToken, 'username')) as InstagramUserResponse;

    if (username !== process.env.IG_USERNAME) {
      throw new Error(`Trying to update Instagram feed as wrong user: @${username}`);
    }

    // refresh existing token
    const { access_token: refreshedToken } = await ig.refreshLongLivedToken(longLifeToken);

    await cacheAccessToken(refreshedToken);

    return refreshedToken;
  } catch (err) {
    console.error('Unable to fetch or refresh long-life access token', err.message);
  }
}

export async function hasValidAccessToken({ ig }: HasValidAccessTokenProps) {
  try {
    const { IG_TOKEN_ID: tokenId } = process.env;

    if (!tokenId) {
      throw new Error('instagram.auth misconfigured: hasValidAccessToken missing env vars');
    }

    const longLifeToken = await getToken({ tokenId });

    return typeof longLifeToken === 'string';
  } catch (err) {
    return false;
  }
}
