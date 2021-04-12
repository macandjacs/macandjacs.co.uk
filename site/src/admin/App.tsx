import React, { useCallback, useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Header } from './Features/Layout/Header';
import { Instagram } from './features/Instagram/Instagram';

import netlifyIdentity from 'netlify-identity-widget';
import { CafeMenu } from './features/CafeMenu/CafeMenu';
import { Notification } from './features/Layout/Notification';

import { NetlifyContext } from './contexts/netlify';

const queryClient = new QueryClient();

function useForceUpdate() {
  const [, setValue] = useState(0); // integer state
  return () => setValue((value) => value + 1); // update the state to force render
}

function App() {
  const user = netlifyIdentity.currentUser();
  const forceUpdate = useForceUpdate();
  const [jwt, setJwt] = useState<string>();

  if (!user) {
    netlifyIdentity.open();
  }

  const onLogin = useCallback(async (user) => {
    setJwt(await netlifyIdentity.refresh());
    forceUpdate();
  }, []);

  useEffect(() => {
    async function checkJwt() {
      if (!jwt) {
        setJwt(await netlifyIdentity.refresh());
      }
    }
    checkJwt();
  }, []);

  useEffect(() => {
    netlifyIdentity.on('init', (user) => console.log(user));
    netlifyIdentity.on('login', onLogin);
    netlifyIdentity.on('logout', forceUpdate);

    return () => {
      netlifyIdentity.off('login', onLogin);
      netlifyIdentity.off('logout');
    };
  }, []);

  return (
    <>
      <Notification />
      <QueryClientProvider client={queryClient}>
        <NetlifyContext.Provider value={{ jwt }}>
          <div className="px-4 sm:px-6 max-w-7xl mx-auto">
            <Header user={user} />
            <div className="flex mt-8 gap-4 flex-col md:flex-row">
              <div className="flex-1">
                <CafeMenu />
              </div>
              <div className="flex-1">
                <Instagram />
              </div>
            </div>
          </div>
        </NetlifyContext.Provider>
      </QueryClientProvider>
    </>
  );
}

netlifyIdentity.init();

ReactDOM.render(<App />, document.getElementById('admin-app'));
