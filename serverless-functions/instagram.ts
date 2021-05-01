/// <reference types="../../node_modules/instagram-basic-display/lib" />

require('dotenv').config();

import { Handler } from '@netlify/functions';

import { getPosts } from './services/instagram/posts';
import { isAuthenticated } from './services/netlify/auth';
import { authenticate, fetchAccessToken, hasValidAccessToken } from './services/instagram/auth';

const InstagramBasicDisplayApi = require('instagram-basic-display');

const { IG_APP_ID, IG_APP_SECRET, IG_REDIRECT_URI } = process.env;

const ig: InstagramBasicDisplayApi = new InstagramBasicDisplayApi({
  appId: IG_APP_ID,
  appSecret: IG_APP_SECRET,
  redirectUri: IG_REDIRECT_URI
});

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET, PUT',
  'Access-Control-Allow-Origin': '*'
};

export const handler: Handler = async (event, context) => {
  const isIFTTT = event.path.includes(process.env.IG_IFTTT_ID!);

  if (!isAuthenticated(context) && !isIFTTT) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({
        message: 'User not authenticated'
      })
    };
  }

  if (event.path.includes('/check-token')) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ hasValidAccessToken: await hasValidAccessToken({ ig }) })
    };
  }

  if (event.path.includes('/refresh')) {
    const { code } = event.queryStringParameters!;

    const longLifeToken =
      typeof code !== 'undefined' ? await authenticate({ code, ig }) : await fetchAccessToken({ ig });

    if (typeof longLifeToken === 'undefined') {
      return {
        statusCode: 401,
        body: JSON.stringify({
          message: 'Not authenticated with Instagram',
          data: { authorizationUrl: ig.authorizationUrl }
        })
      };
    }

    await getPosts({ ig, longLifeToken });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        message: 'IG Posts Refreshed'
      })
    };
  }

  return {
    statusCode: 404,
    headers,
    body: JSON.stringify({
      message: 'Not found'
    })
  };
};
