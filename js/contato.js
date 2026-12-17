(function () {
  var form = document.getElementById('form-contato');
  if (!form) return;

  var extraLabel = document.getElementById('extra-label');
  var extraInput = document.getElementById('extra');
  var perfis = {
    'Prefeitura': ['Órgão e cargo (opcional)', 'Ex.: Secretaria de Meio Ambiente — gestor'],
    'Empresa': ['Empresa e CNPJ (opcional)', 'Ex.: Empresa Exemplo Ltda — 00.000.000/0001-00'],
    'Borracharia': ['Nome da borracharia (opcional)', 'Ex.: Borracharia do Centro'],
    'Outro': ['Informação complementar (opcional)', 'Conte um pouco sobre o seu caso']
  };

  form.addEventListener('change', function (evento) {
    if (evento.target.name !== 'perfil') return;
    var config = perfis[evento.target.value];
    if (!config) return;
    extraLabel.textContent = config[0];
    extraInput.placeholder = config[1];
  });

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    var dados = new FormData(form);
    var v = function (campo) { return String(dados.get(campo) || '').trim(); };
    var mensagem = [
      'Olá! Quero solicitar uma coleta de pneus inservíveis.',
      '',
      'Nome/razão social: ' + v('nome'),
      'Tipo: ' + v('perfil')
    ];
    if (v('extra')) mensagem.push('Complemento: ' + v('extra'));
    mensagem.push(
      'Cidade: ' + v('cidade'),
      'Volume estimado: ' + v('volume'),
      'Telefone/WhatsApp: ' + v('telefone'),
      'E-mail: ' + v('email')
    );
    if (v('mensagem')) mensagem.push('', 'Detalhes: ' + v('mensagem'));

    window.open('https://wa.me/5519996764474?text=' + encodeURIComponent(mensagem.join('\n')), '_blank', 'noopener');
  });
})();
