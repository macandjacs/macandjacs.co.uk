import React from 'react';

interface ContextProps {
  message: string;
  setNotificationMessage(message: string): void;
}

export const defaultState = {
  message: '',
  setNotificationMessage: () => {}
};

export const NotificationContext = React.createContext<ContextProps>(defaultState);

NotificationContext.displayName = 'NotificationContext';
