import React, { ReactElement, useCallback, useState } from 'react';
import ReactDOM from 'react-dom';
import { PortalFunctionParams, PortalWithState } from 'react-portal';
import { QueryClient, QueryClientProvider, useQuery } from 'react-query';

const queryClient = new QueryClient();

interface Post {
  caption: string;
  thumbnail: string;
  url: string;
}

interface LightboxProps {
  content?: ReactElement;
  onDismiss(): void;
}

function Lightbox({ content, onDismiss }: LightboxProps) {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-primary-900 bg-opacity-90" onClick={onDismiss}>
      <div className="flex items-center justify-center w-full h-full border-2">{content}</div>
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
      const { url } = ev.target.dataset;
      setSelectedImage(
        <img
          src={url}
          alt=""
          className="object-contain max-w-md shadow-2xl cursor-pointer rounded-xl md:max-w-2xl"
          onClick={closePortal}
        />
      );
      !isOpen && openPortal(ev);
    },
    [isOpen, portal, openPortal]
  );

  if (isLoading) {
    return (
      <svg
        className="w-20 h-20 mx-auto my-10 animate-spin text-primary-100"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          clipRule="evenodd"
        />
      </svg>
    );
  }

  if (error) {
    console.error('Unable to retrieve Instagram posts', error);
    return null;
  }

  const images = Object.entries<Post>(data).map(([id, post]) => (
    <div key={`ig-${id}`} className="col-auto">
      <img
        data-url={post.url}
        src={`data:image/png;base64,${post.thumbnail}`}
        alt=""
        className="cursor-pointer rounded-xl"
        onClick={onShowImage}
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

ReactDOM.render(
  <QueryClientProvider client={queryClient}>
    <PortalWithState closeOnEsc closeOnOutsideClick>
      {(props) => <InstagramPosts {...props} />}
    </PortalWithState>
  </QueryClientProvider>,
  document.getElementById('instagram')
);
