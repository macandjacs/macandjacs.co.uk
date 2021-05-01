export type InstagramId = string;

export type InstagramMedia = {
  caption: string;
  id: InstagramId;
  media_url: string;
  permalink: string;
  timestamp: string;
  username: string;
} & (InstagramCarousel | InstagramImage | InstagramVideo);

export interface InstagramVideo {
  media_type: 'VIDEO';
  thumbnail_url: string;
}

export interface InstagramCarousel {
  media_type: 'CAROUSEL_ALBUM';
}

export interface InstagramImage {
  media_type: 'IMAGE';
}

export interface InstagramUserResponse {
  id: string;
  username: string;
}

export interface InstagramMediaResponse {
  data: InstagramMedia[];
}
