import { HandlerContext } from '@netlify/functions';

export function isAuthenticated(context: HandlerContext) {
  return typeof context.clientContext !== 'undefined' && 'identity' in context.clientContext;
}
