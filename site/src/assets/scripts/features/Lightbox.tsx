import React, { ReactElement } from 'react';

interface LightboxProps {
  content?: ReactElement;
  onDismiss(): void;
}

export function Lightbox({ content, onDismiss }: LightboxProps) {
  return (
    <div className="fixed top-0 left-0 w-full h-full bg-primary-900 bg-opacity-90" onClick={onDismiss}>
      <div className="flex items-center justify-center w-full h-full border-2">{content}</div>
    </div>
  );
}
