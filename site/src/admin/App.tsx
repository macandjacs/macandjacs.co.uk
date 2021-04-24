import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Header } from './components/Header';
import { Instagram } from './features/Instagram/Instagram';

import netlifyIdentity from 'netlify-identity-widget';
import { CafeMenu } from './features/CafeMenu/CafeMenu';
import { Notification } from './components/Notification';

import { NetlifyContext } from './contexts/netlify';
import { useForceUpdate } from './hooks/useForceUpdate';
import { NotificationContext } from './contexts/notification';

const queryClient = new QueryClient();

function App() {
  const user = netlifyIdentity.currentUser();
  const forceUpdate = useForceUpdate();
  const [jwt, setJwt] = useState<string>();
  const [notification, setNotification] = useState<string>('');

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
    netlifyIdentity.on('init', forceUpdate);
    netlifyIdentity.on('login', onLogin);
    netlifyIdentity.on('logout', forceUpdate);

    return () => {
      netlifyIdentity.off('login', onLogin);
      netlifyIdentity.off('logout');
    };
  }, []);

  const content = user ? (
    <>
      <div className="flex-1">
        <CafeMenu />
      </div>
      <div className="flex-1">
        <Instagram />
      </div>
    </>
  ) : null;

  return (
    <NotificationContext.Provider value={{ message: notification, setNotificationMessage: setNotification }}>
      <Notification />
      <QueryClientProvider client={queryClient}>
        <NetlifyContext.Provider value={{ jwt }}>
          <div className="px-4 sm:px-6 max-w-7xl mx-auto">
            <Header user={user} />
            <div className="flex mt-8 gap-4 flex-col md:flex-row">{content}</div>
          </div>
        </NetlifyContext.Provider>
      </QueryClientProvider>
    </NotificationContext.Provider>
  );
}

netlifyIdentity.init();

ReactDOM.render(<App />, document.getElementById('admin-app'));
