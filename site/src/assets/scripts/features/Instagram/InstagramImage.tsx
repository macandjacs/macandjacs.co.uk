import React, { ImgHTMLAttributes, ReactElement, ReactNode, useCallback, useEffect, useState } from 'react';

export enum InstagramImageSize {
  FULL = 'full',
  THUMBNAIL = 'thumbnail'
}

interface InstagramImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  id: string;
  onFinishedLoading?(hasLoaded: true): void;
  placeholderImage?: JSX.Element;
  size?: InstagramImageSize;
}

export function InstagramImage({
  id,
  placeholderImage,
  onFinishedLoading,
  size = InstagramImageSize.THUMBNAIL,
  ...attributes
}: InstagramImageProps) {
  const [loadedImage, setLoadedImage] = useState<JSX.Element | null>(null);
  const [image, setImage] = useState<JSX.Element | null>(null);

  useEffect(() => {
    setImage(loadedImage);
    if (typeof onFinishedLoading === 'function') onFinishedLoading(true);
  }, [loadedImage]);

  useEffect(() => {
    async function fetchImage() {
      const imageRes = await fetch(`/instagram/${id}/${size}.jpg`);

      if (!imageRes.ok) {
        return;
      }

      const b64Image = await imageRes.text();

      setLoadedImage(<img {...attributes} src={`data:image/jpg;base64,${b64Image}`} data-id={id} />);
    }

    if (typeof placeholderImage !== 'undefined') setImage(placeholderImage);
    fetchImage();
  }, []);

  return image;
}
