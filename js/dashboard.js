document.addEventListener("DOMContentLoaded", () => {

  const usuarioSalvo =
    localStorage.getItem("usuarioLogado");

  if (!usuarioSalvo) {

    redirecionarLogin();
    return;

  }

  let usuario;

  try {

    usuario = JSON.parse(usuarioSalvo);

  } catch (erro) {

    localStorage.removeItem("usuarioLogado");

    redirecionarLogin();
    return;

  }

  if (!usuario || !usuario.nome) {

    redirecionarLogin();
    return;

  }

  const titulo =
    document.getElementById("nomeUsuario");

  if (titulo) {

    titulo.innerHTML =
      `Bem-vindo, ${usuario.nome}`;

  }

});

function logout() {

  localStorage.removeItem("usuarioLogado");

  redirecionarLogin();

}

function redirecionarLogin() {

  window.location.href =
    "../edunova-ai/login.html";

}