import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { Header } from './Layout/Header';
import { Instagram } from './Instagram/Instagram';

import netlifyIdentity from 'netlify-identity-widget';

function useForceUpdate() {
  const [, setValue] = useState(0); // integer state
  return () => setValue((value) => value + 1); // update the state to force render
}

function App() {
  const user = netlifyIdentity.currentUser();
  const forceUpdate = useForceUpdate();

  if (!user) {
    netlifyIdentity.open();
  }

  useEffect(() => {
    netlifyIdentity.on('login', forceUpdate);
    netlifyIdentity.on('logout', forceUpdate);

    return () => {
      netlifyIdentity.off('login', forceUpdate);
      netlifyIdentity.off('logout', forceUpdate);
    };
  }, []);

  return (
    <>
      <Header user={user} />
      <Instagram />
    </>
  );
}

netlifyIdentity.init();

ReactDOM.render(<App />, document.getElementById('admin-app'));
