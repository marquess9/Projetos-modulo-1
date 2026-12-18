// ===============================================
// CARRINHO E FAVORITOS - La Piazza
// Tudo é guardado no localStorage do navegador,
// por isso funciona em todas as páginas do site.
// ===============================================

// -----------------------------------------------
// Funções para ler e salvar o carrinho
// -----------------------------------------------
function pegarCarrinho() {
  var dados = localStorage.getItem("carrinho");
  if (dados) {
    return JSON.parse(dados);
  }
  return [];
}

function salvarCarrinho(carrinho) {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  atualizarContadores();
}

// -----------------------------------------------
// Funções para ler e salvar os favoritos
// -----------------------------------------------
function pegarFavoritos() {
  var dados = localStorage.getItem("favoritos");
  if (dados) {
    return JSON.parse(dados);
  }
  return [];
}

function salvarFavoritos(favoritos) {
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
  atualizarContadores();
}

// -----------------------------------------------
// Atualiza os numerinhos ao lado dos ícones do menu
// -----------------------------------------------
function atualizarContadores() {
  var carrinho = pegarCarrinho();
  var favoritos = pegarFavoritos();

  var totalItensCarrinho = 0;
  for (var i = 0; i < carrinho.length; i++) {
    totalItensCarrinho += carrinho[i].quantidade;
  }

  var contadorCarrinho = document.getElementById("contadorCarrinho");
  var contadorFavoritos = document.getElementById("contadorFavoritos");

  if (contadorCarrinho) {
    contadorCarrinho.textContent = totalItensCarrinho;
  }
  if (contadorFavoritos) {
    contadorFavoritos.textContent = favoritos.length;
  }
}

// -----------------------------------------------
// Adicionar um item ao carrinho
// (o botão fica dentro de .menu-item, por isso
// usamos closest() para achar os dados do prato)
// -----------------------------------------------
function adicionarAoCarrinho(botao) {
  var item = botao.closest(".menu-item");
  var id = item.getAttribute("data-id");
  var nome = item.querySelector("h3").textContent.trim();
  var preco = parseFloat(item.getAttribute("data-preco"));

  var carrinho = pegarCarrinho();

  // Verifica se o item já está no carrinho
  var jaExiste = false;
  for (var i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id === id) {
      carrinho[i].quantidade = carrinho[i].quantidade + 1;
      jaExiste = true;
      break;
    }
  }

  if (!jaExiste) {
    carrinho.push({ id: id, nome: nome, preco: preco, quantidade: 1 });
  }

  salvarCarrinho(carrinho);

  botao.textContent = "Adicionado ✓";
  setTimeout(function () {
    botao.textContent = "Adicionar";
  }, 1000);
}

// -----------------------------------------------
// Aumentar ou diminuir a quantidade de um item
// do carrinho (usado dentro do painel lateral)
// -----------------------------------------------
function mudarQuantidade(id, diferenca) {
  var carrinho = pegarCarrinho();

  for (var i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id === id) {
      carrinho[i].quantidade = carrinho[i].quantidade + diferenca;

      if (carrinho[i].quantidade <= 0) {
        carrinho.splice(i, 1);
      }
      break;
    }
  }

  salvarCarrinho(carrinho);
  mostrarCarrinho();
}

function removerDoCarrinho(id) {
  var carrinho = pegarCarrinho();
  var novoCarrinho = [];

  for (var i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id !== id) {
      novoCarrinho.push(carrinho[i]);
    }
  }

  salvarCarrinho(novoCarrinho);
  mostrarCarrinho();
}

// -----------------------------------------------
// Favoritar / desfavoritar um item
// -----------------------------------------------
function alternarFavorito(botao) {
  var item = botao.closest(".menu-item");
  var id = item.getAttribute("data-id");
  var nome = item.querySelector("h3").textContent.trim();
  var preco = parseFloat(item.getAttribute("data-preco"));

  var favoritos = pegarFavoritos();
  var posicao = -1;

  for (var i = 0; i < favoritos.length; i++) {
    if (favoritos[i].id === id) {
      posicao = i;
      break;
    }
  }

  if (posicao === -1) {
    favoritos.push({ id: id, nome: nome, preco: preco });
    botao.classList.add("ativo");
  } else {
    favoritos.splice(posicao, 1);
    botao.classList.remove("ativo");
  }

  salvarFavoritos(favoritos);
}

function removerFavorito(id) {
  var favoritos = pegarFavoritos();
  var novosFavoritos = [];

  for (var i = 0; i < favoritos.length; i++) {
    if (favoritos[i].id !== id) {
      novosFavoritos.push(favoritos[i]);
    }
  }

  salvarFavoritos(novosFavoritos);
  mostrarFavoritos();
}

// Adiciona um favorito direto ao carrinho pelo id
// (usado pelo botão "Adicionar" dentro do painel de favoritos)
function adicionarFavoritoAoCarrinho(id) {
  var favoritos = pegarFavoritos();
  var carrinho = pegarCarrinho();

  for (var i = 0; i < favoritos.length; i++) {
    if (favoritos[i].id === id) {
      var jaExiste = false;
      for (var j = 0; j < carrinho.length; j++) {
        if (carrinho[j].id === id) {
          carrinho[j].quantidade = carrinho[j].quantidade + 1;
          jaExiste = true;
          break;
        }
      }
      if (!jaExiste) {
        carrinho.push({
          id: favoritos[i].id,
          nome: favoritos[i].nome,
          preco: favoritos[i].preco,
          quantidade: 1
        });
      }
      break;
    }
  }

  salvarCarrinho(carrinho);
  mostrarCarrinho();
}

// -----------------------------------------------
// Monta o conteúdo do painel do carrinho
// -----------------------------------------------
function mostrarCarrinho() {
  var carrinho = pegarCarrinho();
  var lista = document.getElementById("listaCarrinho");
  var totalTexto = document.getElementById("totalCarrinho");

  if (!lista) {
    return;
  }

  if (carrinho.length === 0) {
    lista.innerHTML = "<p class='painel-vazio'>Seu carrinho está vazio.</p>";
    totalTexto.textContent = "R$ 0";
    return;
  }

  var html = "";
  var total = 0;

  for (var i = 0; i < carrinho.length; i++) {
    var item = carrinho[i];
    var subtotal = item.preco * item.quantidade;
    total += subtotal;

    html += "<div class='item-painel'>";
    html += "  <div class='item-painel-info'>";
    html += "    <h4>" + item.nome + "</h4>";
    html += "    <span>R$ " + item.preco + " cada</span>";
    html += "  </div>";
    html += "  <div class='item-painel-qtd'>";
    html += "    <button onclick=\"mudarQuantidade('" + item.id + "', -1)\">-</button>";
    html += "    " + item.quantidade + "";
    html += "    <button onclick=\"mudarQuantidade('" + item.id + "', 1)\">+</button>";
    html += "  </div>";
    html += "  <button class='item-painel-remover' onclick=\"removerDoCarrinho('" + item.id + "')\">✕</button>";
    html += "</div>";
  }

  lista.innerHTML = html;
  totalTexto.textContent = "R$ " + total.toFixed(2).replace(".", ",");
}

// -----------------------------------------------
// Monta o conteúdo do painel de favoritos
// -----------------------------------------------
function mostrarFavoritos() {
  var favoritos = pegarFavoritos();
  var lista = document.getElementById("listaFavoritos");

  if (!lista) {
    return;
  }

  if (favoritos.length === 0) {
    lista.innerHTML = "<p class='painel-vazio'>Você ainda não favoritou nenhum item.</p>";
    return;
  }

  var html = "";

  for (var i = 0; i < favoritos.length; i++) {
    var item = favoritos[i];

    html += "<div class='item-painel'>";
    html += "  <div class='item-painel-info'>";
    html += "    <h4>" + item.nome + "</h4>";
    html += "    <span>R$ " + item.preco + "</span>";
    html += "  </div>";
    html += "  <button class='btn-carrinho' onclick=\"adicionarFavoritoAoCarrinho('" + item.id + "')\">Adicionar</button>";
    html += "  <button class='item-painel-remover' onclick=\"removerFavorito('" + item.id + "')\">✕</button>";
    html += "</div>";
  }

  lista.innerHTML = html;
}

// -----------------------------------------------
// Abrir e fechar os painéis laterais
// -----------------------------------------------
function abrirCarrinho() {
  mostrarCarrinho();
  document.getElementById("painelCarrinho").classList.add("aberto");
}

function abrirFavoritos() {
  mostrarFavoritos();
  document.getElementById("painelFavoritos").classList.add("aberto");
}

function fecharPainel(idPainel) {
  document.getElementById(idPainel).classList.remove("aberto");
}

// Fecha o painel se a pessoa clicar fora da caixinha branca
function cliqueForaFecha(evento, idPainel) {
  if (evento.target.id === idPainel) {
    fecharPainel(idPainel);
  }
}

// ===============================================
// CONTAS DE USUÁRIO - cadastro e login
// Assim como o carrinho, tudo fica no localStorage,
// já que o site não tem servidor. Por isso a senha
// fica salva no navegador sem criptografia - serve
// para o funcionamento do site, não é um login seguro
// de verdade (para isso seria preciso um backend).
// ===============================================
function pegarUsuarios() {
  var dados = localStorage.getItem("usuarios");
  if (dados) {
    return JSON.parse(dados);
  }
  return [];
}

function salvarUsuarios(usuarios) {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

function pegarUsuarioLogado() {
  var email = localStorage.getItem("usuarioLogado");
  if (!email) {
    return null;
  }

  var usuarios = pegarUsuarios();
  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email === email) {
      return usuarios[i];
    }
  }
  return null;
}

// -----------------------------------------------
// Cadastro de um novo usuário
// -----------------------------------------------
function cadastrarUsuario(evento) {
  evento.preventDefault();

  var nome = document.getElementById("nomeCadastro").value.trim();
  var email = document.getElementById("emailCadastro").value.trim().toLowerCase();
  var telefone = document.getElementById("telefoneCadastro").value.trim();
  var endereco = document.getElementById("enderecoCadastro").value.trim();
  var senha = document.getElementById("senhaCadastro").value;
  var confirmarSenha = document.getElementById("confirmarSenhaCadastro").value;
  var mensagem = document.getElementById("mensagemErroCadastro");

  mensagem.textContent = "";

  if (!nome || !email || !senha) {
    mensagem.textContent = "Preencha ao menos nome, e-mail e senha.";
    return;
  }

  if (senha.length < 4) {
    mensagem.textContent = "A senha precisa ter pelo menos 4 caracteres.";
    return;
  }

  if (senha !== confirmarSenha) {
    mensagem.textContent = "As senhas não coincidem.";
    return;
  }

  var usuarios = pegarUsuarios();
  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email === email) {
      mensagem.textContent = "Já existe uma conta com esse e-mail.";
      return;
    }
  }

  usuarios.push({
    nome: nome,
    email: email,
    telefone: telefone,
    endereco: endereco,
    senha: senha
  });

  salvarUsuarios(usuarios);
  localStorage.setItem("usuarioLogado", email);
  window.location.href = "index.html";
}

// -----------------------------------------------
// Login de um usuário já cadastrado
// -----------------------------------------------
function fazerLogin(evento) {
  evento.preventDefault();

  var email = document.getElementById("emailLogin").value.trim().toLowerCase();
  var senha = document.getElementById("senhaLogin").value;
  var mensagem = document.getElementById("mensagemErroLogin");

  mensagem.textContent = "";

  var usuarios = pegarUsuarios();
  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email === email && usuarios[i].senha === senha) {
      localStorage.setItem("usuarioLogado", email);
      window.location.href = "index.html";
      return;
    }
  }

  mensagem.textContent = "E-mail ou senha incorretos.";
}

function fazerLogout() {
  localStorage.removeItem("usuarioLogado");
  window.location.href = "index.html";
}

// Abre/fecha o menu com o nome do usuário no cabeçalho
function alternarMenuConta() {
  var menu = document.getElementById("menuUsuario");
  if (menu) {
    menu.classList.toggle("aberto");
  }
}

// Monta a área de conta no cabeçalho (chamado em toda página)
function atualizarAreaConta() {
  var area = document.getElementById("areaConta");
  if (!area) {
    return;
  }

  var usuario = pegarUsuarioLogado();

  if (usuario) {
    var primeiroNome = usuario.nome.split(" ")[0];
    area.innerHTML =
      "<div class='conta-nav'>" +
      "  <button class='conta-botao' onclick='alternarMenuConta()'>👤 " + primeiroNome + "</button>" +
      "  <div class='menu-usuario' id='menuUsuario'>" +
      "    <a href='finalizar.html'>Finalizar pedido</a>" +
      "    <button onclick='fazerLogout()'>Sair</button>" +
      "  </div>" +
      "</div>";
  } else {
    area.innerHTML = "<a href='login.html' class='conta-botao'>Entrar</a>";
  }
}

// Fecha o menu de usuário se clicar fora dele
document.addEventListener("click", function (evento) {
  var menu = document.getElementById("menuUsuario");
  if (menu && menu.classList.contains("aberto") && !evento.target.closest(".conta-nav")) {
    menu.classList.remove("aberto");
  }
});

// ===============================================
// FINALIZAÇÃO DO PEDIDO (tela de checkout)
// ===============================================
function pegarPedidos() {
  var dados = localStorage.getItem("pedidos");
  if (dados) {
    return JSON.parse(dados);
  }
  return [];
}

function salvarPedidos(pedidos) {
  localStorage.setItem("pedidos", JSON.stringify(pedidos));
}

// Mostra os itens do carrinho e o total na tela de finalizar pedido
function montarResumoPedido() {
  var carrinho = pegarCarrinho();
  var lista = document.getElementById("resumoItens");
  var totalTexto = document.getElementById("resumoTotal");
  var botao = document.getElementById("botaoConfirmarPedido");

  if (!lista) {
    return;
  }

  if (carrinho.length === 0) {
    lista.innerHTML = "<p class='painel-vazio'>Seu carrinho está vazio. Volte ao cardápio para adicionar itens.</p>";
    if (totalTexto) {
      totalTexto.textContent = "R$ 0";
    }
    if (botao) {
      botao.disabled = true;
    }
    return;
  }

  var html = "";
  var total = 0;

  for (var i = 0; i < carrinho.length; i++) {
    var item = carrinho[i];
    var subtotal = item.preco * item.quantidade;
    total += subtotal;

    html += "<div class='item-painel'>";
    html += "  <div class='item-painel-info'>";
    html += "    <h4>" + item.nome + "</h4>";
    html += "    <span>" + item.quantidade + " x R$ " + item.preco + "</span>";
    html += "  </div>";
    html += "  <span>R$ " + subtotal.toFixed(2).replace(".", ",") + "</span>";
    html += "</div>";
  }

  lista.innerHTML = html;
  if (totalTexto) {
    totalTexto.textContent = "R$ " + total.toFixed(2).replace(".", ",");
  }
  if (botao) {
    botao.disabled = false;
  }
}

// Se o usuário estiver logado, preenche nome/telefone/endereço automaticamente
function preencherDadosUsuario() {
  var usuario = pegarUsuarioLogado();
  if (!usuario) {
    return;
  }

  var campoNome = document.getElementById("nomeEntrega");
  var campoTelefone = document.getElementById("telefoneEntrega");
  var campoEndereco = document.getElementById("enderecoEntrega");

  if (campoNome && !campoNome.value) {
    campoNome.value = usuario.nome;
  }
  if (campoTelefone && !campoTelefone.value) {
    campoTelefone.value = usuario.telefone || "";
  }
  if (campoEndereco && !campoEndereco.value) {
    campoEndereco.value = usuario.endereco || "";
  }
}

// Confirma o pedido: valida os campos, salva o pedido e esvazia o carrinho
function finalizarPedido(evento) {
  evento.preventDefault();

  var carrinho = pegarCarrinho();
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }

  var nome = document.getElementById("nomeEntrega").value.trim();
  var telefone = document.getElementById("telefoneEntrega").value.trim();
  var endereco = document.getElementById("enderecoEntrega").value.trim();
  var pagamentoSelecionado = document.querySelector("input[name='pagamento']:checked");

  if (!nome || !telefone || !endereco || !pagamentoSelecionado) {
    alert("Preencha nome, telefone, endereço e escolha a forma de pagamento.");
    return;
  }

  var total = 0;
  for (var i = 0; i < carrinho.length; i++) {
    total += carrinho[i].preco * carrinho[i].quantidade;
  }

  var pedido = {
    id: Date.now(),
    data: new Date().toLocaleString("pt-BR"),
    nome: nome,
    telefone: telefone,
    endereco: endereco,
    pagamento: pagamentoSelecionado.value,
    itens: carrinho,
    total: total
  };

  var pedidos = pegarPedidos();
  pedidos.push(pedido);
  salvarPedidos(pedidos);

  // Esvazia o carrinho depois de confirmar o pedido
  salvarCarrinho([]);

  document.getElementById("formFinalizar").style.display = "none";
  document.getElementById("resumoConfirmacao").style.display = "block";
  document.getElementById("numeroPedido").textContent = pedido.id;
}

// -----------------------------------------------
// Quando a página carrega:
// - atualiza os contadores do cabeçalho
// - marca com coração ativo os itens já favoritados
// - atualiza a área de conta (Entrar / nome do usuário)
// - se for a tela de finalizar pedido, monta o resumo
// -----------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  atualizarContadores();
  atualizarAreaConta();

  var favoritos = pegarFavoritos();
  var botoesFavorito = document.querySelectorAll(".btn-favorito");

  botoesFavorito.forEach(function (botao) {
    var item = botao.closest(".menu-item");
    var id = item.getAttribute("data-id");

    for (var i = 0; i < favoritos.length; i++) {
      if (favoritos[i].id === id) {
        botao.classList.add("ativo");
        break;
      }
    }
  });

  if (document.getElementById("resumoItens")) {
    montarResumoPedido();
    preencherDadosUsuario();
  }
});