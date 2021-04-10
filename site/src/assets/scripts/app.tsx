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

  const images = Object.entries<Post>(data).map(([id, post]) => (
    <div key={`ig-${id}`} className="col-auto">
      <img src={`data:image/png;base64,${post.thumbnail}`} alt="" className="rounded-xl" />
    </div>
  ));

  return (
    <div className="max-w-7xl mx-4 xl:mx-auto mb-8 sm:mb-8">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-6">{images}</div>
    </div>
  );
}

ReactDOM.render(
  <QueryClientProvider client={queryClient}>
    <InstagramPosts />
  </QueryClientProvider>,
  document.getElementById('instagram')
);
