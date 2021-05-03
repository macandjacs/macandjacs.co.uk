import React from 'react';

export enum NotificationType {
  SUCCESS = 'success',
  WARN = 'warn'
}

export interface iNotification {
  message: string;
  type?: NotificationType;
}

interface ContextProps {
  notification: iNotification;
  setNotification(notification: iNotification): void;
}

export const defaultState = {
  notification: {
    message: '',
    type: NotificationType.SUCCESS
  },
  setNotification: () => {}
};

export const NotificationContext = React.createContext<ContextProps>(defaultState);

NotificationContext.displayName = 'NotificationContext';
