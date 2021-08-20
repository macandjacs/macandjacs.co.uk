import React, { ReactElement, useCallback, useState } from 'react';
import { PortalFunctionParams } from 'react-portal';
import { useQuery } from 'react-query';

import { Lightbox } from '../Lightbox';
import { InstagramImage, InstagramImageSize } from './InstagramImage';
import { InstagramPlaceholder } from './InstagramPlaceholder';

function FullImage({ caption, closePortal, id }: { caption: string; closePortal: () => void; id: string }) {
  const [hasLoadedLargeImage, setHasLoadedLargeImage] = useState(false);

  return (
    <div className="relative">
      <InstagramImage
        alt={caption}
        className="object-contain max-w-md shadow-2xl cursor-pointer rounded-xl md:max-w-2xl"
        id={id}
        onClick={closePortal}
        onFinishedLoading={setHasLoadedLargeImage}
        placeholderImage={<InstagramPlaceholder />}
        size={InstagramImageSize.FULL}
      />
      {hasLoadedLargeImage && (
        <p className="absolute bottom-0 left-0 px-8 py-6 text-sm text-white shadow-2xl bg-primary-900 rounded-b-xl bg-opacity-80">
          {caption}
        </p>
      )}
    </div>
  );
}

export function InstagramPosts({ closePortal, isOpen, openPortal, portal }: PortalFunctionParams) {
  const { isLoading, error, data } = useQuery('instagramPosts', async () => {
    const igRes = await fetch('/instagram.json');
    return igRes.json();
  });

  const [selectedImage, setSelectedImage] = useState<ReactElement>();

  const onShowImage = useCallback(
    (ev) => {
      const { id, caption } = ev.target.dataset;
      setSelectedImage(<FullImage caption={caption} closePortal={closePortal} id={id} />);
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
        alt=""
        className="cursor-pointer rounded-xl"
        data-caption={data[id].caption}
        id={id}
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
