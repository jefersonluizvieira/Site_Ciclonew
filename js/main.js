(function () {
  const botao = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav-principal');

  function fechar() {
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
    nav.classList.remove('aberto');
  }

  botao.addEventListener('click', function () {
    const aberto = nav.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });

  nav.addEventListener('click', function (evento) {
    if (evento.target.closest('a')) fechar();
  });

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') fechar();
  });
})();
