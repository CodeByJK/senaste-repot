import type { RepoSource } from "../domain/ports";
import { isGitHubRepo } from "./validate-repos";

export const reposGithub: RepoSource = {
  async getRepos(login) {
    try {
      const response = await fetch(
       `/.netlify/functions/repos?login=${encodeURIComponent(login)}`
      );

      if (!response.ok) {
        throw new Error("Kunde inte hämta repositories");
      }

      const data: unknown = await response.json();


      if (!Array.isArray(data) || !data.every(isGitHubRepo)) {
        throw new Error("Ogiltigt repository-format från GitHub");
      }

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
