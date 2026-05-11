const aulas = [

  {
    titulo: "Matemática Básica",
    descricao: "Aprenda matemática do zero.",
    video: "https://www.youtube.com/embed/4MAmKOT9FeU"
  },

  {
    titulo: "Português",
    descricao: "Gramática e redação.",
    video: "https://www.youtube.com/embed/ZwruQAv6YEw"
  },

  {
    titulo: "Biologia",
    descricao: "Genética e corpo humano.",
    video: "https://www.youtube.com/embed/vy0R1M6Q5iE"
  }

];

function carregarAulas() {

  const container =
    document.getElementById("listaAulas");

  if (!container) return;

  container.innerHTML = "";

  aulas.forEach((aula) => {

    const card = document.createElement("div");

    card.classList.add("video-card");

    card.innerHTML = `

      <iframe
        src="${aula.video}"
        title="${aula.titulo}"
        allowfullscreen>
      </iframe>

      <h2>${aula.titulo}</h2>

      <p>${aula.descricao}</p>

    `;

    container.appendChild(card);

  });

}

window.addEventListener("DOMContentLoaded", carregarAulas);