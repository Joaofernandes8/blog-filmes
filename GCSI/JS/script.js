// selecionar
const heroImage = document.getElementById("hero-image");
const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");
const heroExtra = document.getElementById("hero-extra");

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    // pega elementos do card
    const cardImgEl = card.querySelector("img");
    const cardTextEl = card.querySelector("p");

    // pega valores atuais
    const cardImgSrc = cardImgEl.src;
    const heroBg = getComputedStyle(heroImage).backgroundImage; // "url("...")"
    const heroImgSrc = heroBg && heroBg !== 'none'
      ? heroBg.replace(/^url\(["']?/, '').replace(/["']?\)$/, '')
      : '';

    const heroTitleText = heroTitle.textContent;
    const heroDescText = heroDescription.textContent;

    const cardTitleText = card.dataset.title || cardTextEl.textContent;
    const cardDescText = card.dataset.desc || "";

    // coloca a imagem do HERO (base) no card
    if (heroImgSrc) cardImgEl.src = heroImgSrc;
    // coloca a imagem do card no HERO
    heroImage.style.backgroundImage = `url('${cardImgSrc}')`;

    // título e descrição
    // coloca o título/desc do HERO no card
    cardTextEl.textContent = heroTitleText;
    heroTitle.textContent = cardTitleText;
    heroDescription.textContent = cardDescText || heroDescText;

    // Atualiza painel extra (diretor, duração, foto) com dados do card atual ===
    heroExtra.innerHTML = `
      <p><strong>Duração:</strong> ${card.dataset.duration || '—'}</p>
      <p><strong>Diretor:</strong> ${card.dataset.director || '—'}</p>
      <img class="director-photo" src="${card.dataset.directorPhoto || ''}" alt="foto do diretor">
    `;
  });
});
