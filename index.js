const butao = document.querySelector("#Butao-Buscar");
const input = document.querySelector("#Input-Buscar");
const heroContainer = document.querySelector(".hero-container");

butao.addEventListener("click", () => {
  let nomeUser = input.value.trim();
  input.value = "";

  if (!nomeUser) return;

  async function BuscarUserApi() {
    let user = await fetch(`https://api.github.com/users/${nomeUser}`);
    const userObjeto = await user.json();

    let reposRes = await fetch(
      `https://api.github.com/users/${userObjeto.login}/repos?sort=updated&per_page=6`
    );
    const repos = await reposRes.json();

    const reposHTML = repos
      .map((repo) => `
          <a class="repo-card" href="${repo.html_url}" target="_blank">
            <span class="repo-name">${repo.name}</span>
            <span class="repo-desc">${repo.description || "Sem descrição."}</span>
          </a>
        `
      )
      .join("");

    heroContainer.innerHTML = `
      <div class="hero-box">
        <div class="hero-heder">
          <img class="User-foto" src="${userObjeto.avatar_url}">
          <p class="user-arroba">@${userObjeto.login}</p>
          <h2 class="user-name">${userObjeto.name || userObjeto.login}</h2>
          <p class="user-arroba">${userObjeto.bio || ''}</p>
          <button class="butao-perfil" onclick="window.open('${userObjeto.html_url}')">Ver perfil</button>
        </div>
        <div class="hero-status">
          <div class="status">
            <p class="Valor">${userObjeto.public_repos}</p>
            <p>Repositórios</p>
          </div>
          <div class="status">
            <p class="Valor">${userObjeto.followers}</p>
            <p>Seguidores</p>
          </div>
          <div class="status">
            <p class="Valor">${userObjeto.following}</p>
            <p>Seguindo</p>
          </div>
        </div>
        <div class="repositorios">
          <h3>Repositórios públicos recentes</h3>
          <div class="repos">
            ${reposHTML}
          </div>
        </div>
      </div>
    `;
  }

  BuscarUserApi();
});