(function () {
  const form = document.getElementById('form-coleta');
  if (!form) return;

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    const dados = new FormData(form);
    const v = (campo) => String(dados.get(campo) || '').trim();
    const mensagem = [
      'Olá! Quero solicitar uma coleta de pneus inservíveis.',
      '',
      'Nome/razão social: ' + v('nome'),
      'Tipo: ' + v('tipo'),
      'Cidade: ' + v('cidade'),
      'Volume estimado: ' + v('volume'),
      'Telefone/WhatsApp: ' + v('telefone'),
      'E-mail: ' + v('email')
    ];
    if (v('mensagem')) mensagem.push('', 'Detalhes: ' + v('mensagem'));

    window.open('https://wa.me/5519996764474?text=' + encodeURIComponent(mensagem.join('\n')), '_blank', 'noopener');
  });
})();
