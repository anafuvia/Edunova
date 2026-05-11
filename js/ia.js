function perguntarIA() {

  const input =
    document.getElementById("pergunta");

  const resposta =
    document.getElementById("resposta");

  const pergunta =
    input.value.trim().toLowerCase();

  if (!pergunta) {

    resposta.innerHTML =
      "Digite uma pergunta.";

    return;

  }

  let mensagem = "";

  /* BIOLOGIA */

  if (
    pergunta.includes("fotossintese") ||
    pergunta.includes("fotossíntese")
  ) {

    mensagem =
      "Fotossíntese é o processo em que as plantas produzem energia usando luz solar, água e gás carbônico.";

  }

  /* MATEMÁTICA */

  else if (
    pergunta.includes("equação") ||
    pergunta.includes("equacao")
  ) {

    mensagem =
      "Equação é uma igualdade matemática que possui valores desconhecidos chamados incógnitas.";

  }

  /* HISTÓRIA */

  else if (
    pergunta.includes("independência") ||
    pergunta.includes("independencia")
  ) {

    mensagem =
      "A Independência do Brasil ocorreu em 1822 e foi proclamada por Dom Pedro I.";

  }

  /* PORTUGUÊS */

  else if (
    pergunta.includes("substantivo")
  ) {

    mensagem =
      "Substantivo é a palavra usada para nomear seres, objetos, lugares e sentimentos.";

  }

  /* PADRÃO */

  else {

    mensagem =
      "Ainda estou aprendendo sobre esse assunto.";

  }

  resposta.innerHTML = `

    <div class="message-user">
      ${input.value}
    </div>

    <div class="message-ai">
      ${mensagem}
    </div>

  `;

  input.value = "";

}

/* ENTER PARA ENVIAR */

document.addEventListener("DOMContentLoaded", () => {

  const input =
    document.getElementById("pergunta");

  if (!input) return;

  input.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

      perguntarIA();

    }

  });

});