/// <reference types="../../node_modules/instagram-basic-display/lib" />

require('dotenv').config();

import { Handler } from '@netlify/functions';

import { getPosts } from './services/instagram/posts';
import { isAuthenticated } from './services/netlify/auth';
import { authenticate, fetchAccessToken, hasValidAccessToken } from './services/instagram/auth';

const InstagramBasicDisplayApi = require('instagram-basic-display');

interface RedirectProps {
  message: string;
  statusCode: number;
}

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

function redirect({ message, statusCode }: RedirectProps) {
  return {
    statusCode: 301,
    headers: {
      Location: `${process.env.ADMIN_URI!}?statusCode=${statusCode}`,
      'x-source': 'instagram-refresh'
    },
    body: JSON.stringify({
      message: message,
      statusCode: statusCode
    })
  };
}

export const handler: Handler = async (event, context) => {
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
      if (code) {
        return redirect({ message: 'Not authenticated with Instagram', statusCode: 401 });
      }

      return {
        statusCode: 401,
        body: JSON.stringify({
          message: 'Not authenticated with Instagram',
          data: { authorizationUrl: ig.authorizationUrl }
        })
      };
    }

    await getPosts({ ig, longLifeToken });

    if (code) {
      return redirect({ message: 'Instagram posts refreshed', statusCode: 200 });
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        message: 'Instagram posts refreshed'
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
