import fetch from 'node-fetch';
import sharp from 'sharp';

import { getFileContents } from '../../lib/fs';
import * as github from '../../lib/github';
import { InstagramId, InstagramMediaResponse, InstagramVideo } from './types';

interface GetPostsProps {
  ig: InstagramBasicDisplayApi;
  longLifeToken: string;
}

type Posts = Record<InstagramId, Post>;

type Post = {
  caption: string;
  thumbnail: string;
  url: string;
};

const MAX_IMAGES = 6;
const IMAGE_EDGE_PX = 200;

export async function getPosts({ ig, longLifeToken }: GetPostsProps) {
  const igData = (await ig.retrieveUserMedia(
    longLifeToken,
    MAX_IMAGES,
    'caption,id,media_type,media_url,thumbnail_url'
  )) as InstagramMediaResponse;

  const igPosts = getFileContents<Posts>({
    file: `${__dirname}/.cache/instagram.json`
  });

  const files: Record<string, string> = {};

  for (const media of igData.data) {
    if (media.id in igPosts) {
      // continue;
    }

    const igPath = `site/src/static/instagram/${media.id}`;

    const image = (media as InstagramVideo).thumbnail_url ? (media as InstagramVideo).thumbnail_url : media.media_url;

    const imageRes = await fetch(image);
    const imageBuffer = await imageRes.buffer();

    const thumbnail = await getThumbnail(imageBuffer);

    igPosts[media.id] = { caption: media.caption, url: image, thumbnail: thumbnail.toString('base64') };

    files[`${igPath}/thumbnail.jpg`] = thumbnail.toString('utf8');
    files[`${igPath}/full.jpg`] = imageBuffer.toString('utf8');
  }

  await github.push({
    files: {
      'site/src/static/instagram.json': JSON.stringify(igPosts, null, 2),
      ...files
    },
    commit: 'Updated Instagram feed'
  });

  return igPosts;
}

async function getThumbnail(imageBuffer: Buffer) {
  const thumbnail = await sharp(imageBuffer)
    .resize({
      width: IMAGE_EDGE_PX,
      height: IMAGE_EDGE_PX,
      fit: sharp.fit.cover,
      position: sharp.strategy.entropy
    })
    .sharpen()
    .jpeg({ quality: 100 })
    .toBuffer();

  return thumbnail;
}
