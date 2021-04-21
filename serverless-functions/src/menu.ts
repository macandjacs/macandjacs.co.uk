require('dotenv').config();

import { APIGatewayEvent } from 'aws-lambda';
import Busboy from 'busboy';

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

  if (!isAuthenticated({ context })) {
    return {
      statusCode: 401,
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

  const busboy = new Busboy({ headers: event.headers });

  busboy.on('file', (fieldname, file, filename, encoding, mimetype) => {
    file.on('data', async (data: Buffer) => {
      console.log({ filename, contentType: mimetype });
      console.log(data);

      await github.push({
        commit: 'Uploaded new menu',
        files: {
          'site/src/static/menu.pdf': data.toString('binary')
        }
      });
    });
  });

  busboy.write(event.body, 'binary');
  busboy.end();

  return {
    statusCode: 200,
    headers
  };
}
