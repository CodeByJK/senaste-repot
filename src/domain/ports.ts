import type { Repo } from "./repo";

export type RepoSource = {
  getRepos(login: string): Promise<Repo[]>;
};
