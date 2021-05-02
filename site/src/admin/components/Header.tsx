import React from 'react';
import netlifyIdentity, { User } from 'netlify-identity-widget';

import logo from '../../assets/images/logo.svg';

interface AuthenticatActionsProps {
  user: User;
}

interface HeaderProps {
  user: User | null;
}

function AuthenticatedActions({ user }: AuthenticatActionsProps) {
  return (
    <>
      <a
        href="#"
        onClick={netlifyIdentity.logout}
        className="ml-8 whitespace-nowrap inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary-600 hover:bg-primary-700"
      >
        Logout
      </a>
    </>
  );
}

function NonAuthenticatedActions() {
  return (
    <a
      href="#"
      onClick={() => netlifyIdentity.open('login')}
      className="ml-8 whitespace-nowrap inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary-600 hover:bg-primary-700"
    >
      Login
    </a>
  );
}

export function Header({ user }: HeaderProps) {
  const actions = user ? <AuthenticatedActions user={user} /> : <NonAuthenticatedActions />;

  return (
    <div className="flex justify-between items-center border-b-2 border-gray-100 py-6 md:justify-start md:space-x-10">
      <div className="flex flex-grow justify-start self-start lg:w-0">
        <a href="/" className="absolute">
          <span className="sr-only">Mac &amp; Jac's</span>
          <img className="w-auto h-20" src={logo} alt="" />
        </a>
      </div>
      <div className="flex items-center justify-end md:flex-1 lg:w-0">{actions}</div>
    </div>
  );
}
