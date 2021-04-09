/// <reference types="../../node_modules/instagram-basic-display/lib" />

require('dotenv').config();

import { APIGatewayEvent } from 'aws-lambda';

import { getPosts } from './instagram/posts';
import { isAuthenticated } from './netlify/auth';
import { authenticate, fetchAccessToken } from './instagram/auth';

import { NetlifyContext } from './netlify/types';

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

export async function handler(event: APIGatewayEvent, context: NetlifyContext) {
  console.log({ isAuthenticated: isAuthenticated({ context }) });

  const { code } = event.queryStringParameters!;

  const longLifeToken = typeof code !== 'undefined' ? await authenticate({ code, ig }) : await fetchAccessToken({ ig });

  if (typeof longLifeToken === 'undefined') {
    return {
      statusCode: 401,
      body: JSON.stringify({
        message: 'Not authenticated with Instagram',
        data: { authorizationUrl: ig.authorizationUrl }
      })
    };
  }

  const posts = await getPosts({ ig, longLifeToken });

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify(posts)
  };
}
