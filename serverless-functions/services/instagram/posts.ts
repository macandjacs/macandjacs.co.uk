import fetch from 'node-fetch';
import sharp from 'sharp';

import { getFileContents } from '../../lib/fs';
import { InstagramId, InstagramMediaResponse, InstagramVideo } from './types';
import * as github from '../../lib/github';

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

  for (const media of igData.data) {
    if (media.id in igPosts) {
      // continue;
    }

    const image = (media as InstagramVideo).thumbnail_url ? (media as InstagramVideo).thumbnail_url : media.media_url;
    const thumbnail = await getThumbnail(image);

    igPosts[media.id] = { caption: media.caption, url: image, thumbnail: thumbnail.toString('base64') };
  }

  await github.push({
    files: {
      'site/src/static/instagram.json': JSON.stringify(igPosts, null, 2)
    },
    commit: 'Updated Instagram feed'
  });

  return igPosts;
}

async function getThumbnail(image: string) {
  const imageRes = await fetch(image);
  const imageBuffer = await imageRes.buffer();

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
