import type { RepoSource } from "../domain/ports";

export const reposFake: RepoSource = {
  async getRepos() {
    return [
      { name: "u06", pushedAt: "2026-12-10T14:00:00Z" },
      { name: "u07", pushedAt: "2026-12-16T09:15:00Z" },
      { name: "portfolio", pushedAt: "2026-11-02T20:30:00Z" },
    ];
  },
};gi