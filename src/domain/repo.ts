export type Repo = {
  name: string;
  pushedAt: string;
};

export function latest(repos: Repo[]): Repo | undefined {
  return repos.toSorted((a, b) =>
    b.pushedAt.localeCompare(a.pushedAt)
  )[0];
}