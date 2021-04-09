import React from 'react';
import ReactDOM from 'react-dom';
import { QueryClient, QueryClientProvider, useQuery } from 'react-query';

const queryClient = new QueryClient();

interface Post {
  caption: string;
  image: string;
}

export function InstagramFeed() {
  const { isLoading, error, data } = useQuery('instagramFeed', async () => {
    const igRes = await fetch('http://localhost:8888/api/instagram');
    return igRes.json();
  });

  if (isLoading) {
    return <p>Loading Instagram feed</p>;
  }

  if (error) {
    console.error('Unable to retrieve Instagram feed', error);
    return null;
  }

  const images = data.slice(0, 6).map((post: Post, idx: number) => (
    <div key={`ig-${idx}`} className="w-40 border-2 border-red-500">
      <img src={post.image} className="object-none" />
    </div>
  ));

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-3 gap-2">{images}</div>
    </div>
  );
}

ReactDOM.render(
  <QueryClientProvider client={queryClient}>{/* <InstagramFeed /> */}</QueryClientProvider>,
  document.getElementById('instagram')
);
