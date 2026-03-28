import React from 'react';
import ReactDOM from 'react-dom';
import { PortalWithState } from 'react-portal';
import { QueryClient, QueryClientProvider } from 'react-query';



const queryClient = new QueryClient();

ReactDOM.render(
  <QueryClientProvider client={queryClient}>
  </QueryClientProvider>,
  document.getElementById('app')
);
