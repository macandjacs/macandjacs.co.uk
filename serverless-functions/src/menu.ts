require('dotenv').config();

import { APIGatewayEvent } from 'aws-lambda';

import { isAuthenticated } from './netlify/auth';
import { NetlifyContext } from './netlify/types';

import * as github from './lib/github';

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'PUT',
  'Access-Control-Allow-Origin': '*'
};

export async function handler(event: APIGatewayEvent, context: NetlifyContext) {
  if (event.httpMethod !== 'PUT') {
    return {
      statusCode: 404,
      headers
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

  if (!isAuthenticated({ context })) {
    return {
      statusCode: 401,
      headers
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
    headers
  };
}
