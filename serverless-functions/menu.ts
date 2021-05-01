require('dotenv').config();

import { Handler } from '@netlify/functions';

import { isAuthenticated } from './services/netlify/auth';

import * as github from './lib/github';

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'PUT',
  'Access-Control-Allow-Origin': '*'
};

export const handler: Handler = async (event, context) => {
  if (event.httpMethod !== 'PUT') {
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({
        message: 'Not found'
      })
    };
  }

  if (!event.body) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        message: 'Nothing to upload'
      })
    };
  }

  if (!isAuthenticated(context)) {
    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({
        message: 'User not authenticated'
      })
    };
  }

  await github.push({
    commit: 'Uploaded new menu',
    files: {
      'site/src/static/menu.b64.pdf': Buffer.from(event.body, 'binary').toString('base64')
    }
  });

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      message: 'Menu uploaded'
    })
  };
};
