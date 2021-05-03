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
import {
  iNotification,
  NotificationContext,
  defaultState as initalNotificationState,
  NotificationType
} from './contexts/notification';

const queryClient = new QueryClient();

function App() {
  const user = netlifyIdentity.currentUser();
  const forceUpdate = useForceUpdate();
  const [jwt, setJwt] = useState(user?.token?.access_token);
  const [notification, setNotification] = useState<iNotification>(initalNotificationState.notification);

  const updateNotification = useCallback(({ message, type = NotificationType.SUCCESS }) => {
    setNotification({ message, type });
  }, []);

  if (!user) {
    netlifyIdentity.open();
  }

  const onLogin = useCallback(async () => {
    setJwt(await netlifyIdentity.refresh());
    forceUpdate();
  }, []);

  useEffect(() => {
    async function checkJwt() {
      if (jwt) {
        setJwt(await netlifyIdentity.refresh());
      }
    }
    checkJwt();
  }, []);

  useEffect(() => {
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
    <NotificationContext.Provider value={{ notification, setNotification: updateNotification }}>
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
