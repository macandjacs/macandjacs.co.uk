import React, { ReactElement, Suspense, useCallback, useState } from 'react';
import { PortalFunctionParams } from 'react-portal';
import { useQuery } from 'react-query';

import { Lightbox } from '../Lightbox';
import { InstagramImage, InstagramImageSize } from './InstagramImage';
import { InstagramPlaceholder } from './InstagramPlaceholder';

interface Post {
  caption: string;
  thumbnail: string;
  url: string;
}

export function InstagramPosts({ closePortal, isOpen, openPortal, portal }: PortalFunctionParams) {
  const { isLoading, error, data } = useQuery('instagramPosts', async () => {
    const igRes = await fetch('/instagram.json');
    return igRes.json();
  });

  const [selectedImage, setSelectedImage] = useState<ReactElement>();

  const onShowImage = useCallback(
    (ev) => {
      const { id } = ev.target.dataset;
      setSelectedImage(
        <InstagramImage
          id={id}
          alt=""
          className="object-contain max-w-md shadow-2xl cursor-pointer rounded-xl md:max-w-2xl"
          onClick={closePortal}
          size={InstagramImageSize.FULL}
        />
      );
      !isOpen && openPortal(ev);
    },
    [isOpen, portal, openPortal]
  );

  if (isLoading) {
    return <InstagramPlaceholder />;
  }

  if (error) {
    console.error('Unable to retrieve Instagram posts', error);
    return null;
  }

  const images = Object.keys(data).map((id) => (
    <div key={`ig-${id}`} className="col-auto">
      <InstagramImage
        id={id}
        alt=""
        className="rounded-xl"
        onClick={onShowImage}
        placeholderImage={<InstagramPlaceholder />}
      />
    </div>
  ));

  return (
    <div className="mx-4 mb-8 max-w-7xl xl:mx-auto sm:mb-8">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-6">{images}</div>
      {portal(<Lightbox content={selectedImage} onDismiss={closePortal} />)}
    </div>
  );
}
