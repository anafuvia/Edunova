function cadastro(){

  const nome =
    document.getElementById('nome').value.trim();

  const email =
    document.getElementById('email').value.trim();

  const senha =
    document.getElementById('senha').value.trim();

  const tipo =
    document.getElementById('tipo').value;

  if(!nome || !email || !senha){

    alert('Preencha todos os campos');
    return;

  }

  const usuario = {
    nome,
    email,
    senha,
    tipo
  };

  localStorage.setItem(
    email,
    JSON.stringify(usuario)
  );

  alert('Conta criada com sucesso');

  window.location.href =
    '../edunova-ai/login.html';
}

function login(){

  const email =
    document.getElementById('email').value.trim();

  const senha =
    document.getElementById('senha').value.trim();

  const usuario =
    JSON.parse(localStorage.getItem(email));

  if(!usuario){

    alert('Usuário não encontrado');
    return;

  }

  if(usuario.senha !== senha){

    alert('Senha incorreta');
    return;

  }

  localStorage.setItem(
    'usuarioLogado',
    JSON.stringify(usuario)
  );

  if(usuario.tipo === 'aluno'){

    window.location.href =
      '../aluno/dashboard.html';

  }else{

    window.location.href =
      '../professor/painel.html';

  }
}