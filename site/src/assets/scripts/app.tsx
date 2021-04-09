import React from 'react';
import ReactDOM from 'react-dom';
import { QueryClient, QueryClientProvider, useQuery } from 'react-query';

const queryClient = new QueryClient();

interface Post {
  caption: string;
  thumbnail: string;
  url: string;
}

export function InstagramPosts() {
  const { isLoading, error, data } = useQuery('instagramPosts', async () => {
    const igRes = await fetch('/instagram.json');
    return igRes.json();
  });

  if (isLoading) {
    return <p>Loading Instagram posts</p>;
  }

  if (error) {
    console.error('Unable to retrieve Instagram posts', error);
    return null;
  }

  for (const [id, post] of Object.entries(data)) {
  }

  const images = Object.entries<Post>(data).map(([id, post]) => (
    <div key={`ig-${id}`} className="w-40 border-2 border-red-500">
      <img src={`data:image/png;base64,${post.thumbnail}`} className="object-none" />
    </div>
  ));

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-3 gap-2">{images}</div>
    </div>
  );
}

ReactDOM.render(
  <QueryClientProvider client={queryClient}>{/* <InstagramPosts /> */}</QueryClientProvider>,
  document.getElementById('instagram')
);
