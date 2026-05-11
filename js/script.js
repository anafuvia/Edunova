const materias = {

  "Matemática": {

    titulo: "Matemática",

    descricao:
      "Aprenda equações, geometria e álgebra.",

    video:
      "https://www.youtube.com/embed/4MAmKOT9FeU"

  },

  "Português": {

    titulo: "Português",

    descricao:
      "Aprenda gramática e redação.",

    video:
      "https://www.youtube.com/embed/ZwruQAv6YEw"

  },

  "História": {

    titulo: "História",

    descricao:
      "Aprenda história geral e brasileira.",

    video:
      "https://www.youtube.com/embed/hcQ4P8dUI2o"

  },

  "Biologia": {

    titulo: "Biologia",

    descricao:
      "Aprenda genética e ecologia.",

    video:
      "https://www.youtube.com/embed/vy0R1M6Q5iE"

  }

};

function abrirMateria(materia) {

  const titulo =
    document.getElementById("tituloMateria");

  const descricao =
    document.getElementById("descricaoMateria");

  const video =
    document.getElementById("videoMateria");

  if (!titulo || !descricao || !video) return;

  const dados = materias[materia];

  if (!dados) {

    titulo.innerHTML = "Matéria não encontrada";

    descricao.innerHTML =
      "Essa matéria ainda não foi cadastrada.";

    video.src = "";

    return;

  }

  titulo.innerHTML = dados.titulo;

  descricao.innerHTML = dados.descricao;

  video.src = dados.video;

}