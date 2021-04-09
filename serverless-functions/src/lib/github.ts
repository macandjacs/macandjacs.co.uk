import { Octokit } from '@octokit/rest';
import { getToken } from './token-store';

interface Push {
  commit: string;
  files: Record<GitHubFilePath, Base64EncodedFileContents>;
}

type Base64EncodedFileContents = string;
type GitHubFilePath = string;

export async function push(changes: Push) {
  const { GITHUB_TOKEN_ID: tokenId, GITHUB_OWNER: owner, GITHUB_REPO: repo } = process.env;

  if (!owner || !repo || !tokenId) {
    throw new Error('GitHub misconfigured in ENV vars');
  }

  const accessToken = await getToken({ tokenId });

  if (!accessToken) {
    throw new Error('Unable to retrieve GitHub token from token-store');
  }

  const github = new Octokit({
    auth: accessToken
  });

  let response;

  response = await github.repos.listCommits({
    owner,
    repo,
    sha: 'main',
    per_page: 1
  });
  let latestCommitSha = response.data[0].sha;
  const treeSha = response.data[0].commit.tree.sha;

  response = await github.git.createTree({
    owner,
    repo,
    base_tree: treeSha,
    tree: Object.keys(changes.files).map((path) => {
      // shut up the compiler...
      const mode: '100644' | '100755' | '040000' | '160000' | '120000' = '100644';
      return {
        path,
        mode,
        content: changes.files[path]
      };
    })
  });
  const newTreeSha = response.data.sha;

  response = await github.git.createCommit({
    owner,
    repo,
    message: changes.commit,
    tree: newTreeSha,
    parents: [latestCommitSha]
  });
  latestCommitSha = response.data.sha;

  return await github.git.updateRef({
    owner,
    repo,
    sha: latestCommitSha,
    ref: `heads/main`,
    force: true
  });
}
