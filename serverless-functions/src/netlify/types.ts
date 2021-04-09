import { User } from 'netlify-identity-widget';

export interface NetlifyIdentityContext {
  identity: User;
}

export interface NetlifyContext {
  clientContext?: NetlifyIdentityContext;
}
