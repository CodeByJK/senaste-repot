import type { RepoSource } from "../domain/ports";

type GitHubRepo = {
  name: string;
  pushed_at: string;
};

export const reposGithub: RepoSource = {
  async getRepos(login) {
    try {
      const response = await fetch(
        `https://api.github.com/users/${login}/repos`,
      );

      if (!response.ok) {
        throw new Error("Kunde inte hämta repositories");
      }

      const data: GitHubRepo[] = await response.json();

      return data.map((repo) => ({
        name: repo.name,
        pushedAt: repo.pushed_at,
      }));
    } catch (error) {
      console.error("Något gick fel:", error);
      throw error;
    }
  },
};
