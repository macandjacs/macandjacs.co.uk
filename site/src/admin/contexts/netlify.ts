import React from 'react';

interface ContextProps {
  jwt: string | undefined;
}

export const NetlifyContext = React.createContext<ContextProps>({
  jwt: ''
});

NetlifyContext.displayName = 'NetlifyContext';
