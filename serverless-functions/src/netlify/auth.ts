import { NetlifyContext } from './types';

interface IsAuthenticatedProps {
  context: NetlifyContext;
}

export function isAuthenticated({ context }: IsAuthenticatedProps) {
  return typeof context.clientContext !== 'undefined' && 'identity' in context.clientContext;
}
