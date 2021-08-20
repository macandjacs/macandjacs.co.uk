import React from 'react';
import ReactDOM from 'react-dom';
import { PortalWithState } from 'react-portal';
import { QueryClient, QueryClientProvider } from 'react-query';

import { InstagramPosts } from './features/Instagram/InstagramPosts';

const queryClient = new QueryClient();

ReactDOM.render(
  <QueryClientProvider client={queryClient}>
    <PortalWithState closeOnEsc closeOnOutsideClick>
      {(props) => <InstagramPosts {...props} />}
    </PortalWithState>
  </QueryClientProvider>,
  document.getElementById('instagram')
);
