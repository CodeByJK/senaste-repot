import type { Repo } from "../domain/repo";

export function render(el: HTMLElement, repo: Repo | undefined) {
  el.textContent = repo
    ? `${repo.name}, ${repo.pushedAt.slice(0, 10)}`
    : "Inga repon.";
}
