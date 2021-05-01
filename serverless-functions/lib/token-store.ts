import fetch from 'node-fetch';

interface GetTokenProps {
  tokenId: string;
}

interface ReplaceTokenProps {
  tokenId: string;
  token: string;
}

export async function getToken({ tokenId }: GetTokenProps): Promise<string | undefined> {
  const { PROJECT_ID: projectId, TOKEN_STORE_API: tokenStoreApi } = process.env;

  if (!projectId || !tokenStoreApi) {
    throw new Error('token-store misconfigured: getToken missing env vars');
  }

  const tokenStoreRes = await fetch(`${tokenStoreApi}/api/token?projectId=${projectId}&tokenId=${tokenId}`);

  if (!tokenStoreRes.ok) {
    return;
  }

  const { token } = await tokenStoreRes.json();
  return token;
}

export async function replaceToken({ tokenId, token }: ReplaceTokenProps) {
  const { PROJECT_ID: projectId, TOKEN_STORE_API: tokenStoreApi } = process.env;

  if (!projectId || !tokenStoreApi) {
    throw new Error('token-store misconfigured: replaceToken missing env vars');
  }

  const tokenStoreRes = await fetch(`${tokenStoreApi}/api/token`, {
    method: 'PUT',
    body: JSON.stringify({
      projectId,
      tokenId,
      token
    })
  });

  if (!tokenStoreRes.ok) {
    throw new Error(`Unable to replace token with id: ${tokenId}`);
  }
}
