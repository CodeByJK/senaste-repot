import "./style.css";
// import { reposFake } from './data/repos-fake';
import { reposGithub } from "./data/repos-github";
import { latest } from "./domain/repo";
import { render } from "./ui/render";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <h1>Senaste GitHub-repot</h1>
  <form id="form">
    <label for="login">GitHub-användarnamn</label>
    <input id="login" name="login" value="CodeByJK" />
    <button type="submit">Hämta senaste repot</button>
  </form>
  <p id="result"></p>
`;

const form = document.querySelector<HTMLFormElement>("#form")!;
const result = document.querySelector<HTMLParagraphElement>("#result")!;

// const source = reposFake;
const source = reposGithub;

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const login = new FormData(form).get("login") as string;

  try {
    result.textContent = "Hämtar repositories...";
    
    const repos = await source.getRepos(login);

    render(result, latest(repos));
  } catch (error) {
    result.textContent = "Kunde inte hämta repositories. Försök igen.";
    console.error(error);
  }
});
