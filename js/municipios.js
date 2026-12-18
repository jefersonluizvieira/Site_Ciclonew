// Página Municípios: busca na lista de cidades e consulta de cobertura via WhatsApp.
(function () {
  var busca = document.getElementById('busca-cidade');
  var resultado = document.getElementById('busca-resultado');
  var cidades = Array.prototype.slice.call(document.querySelectorAll('.cidade'));
  var grupos = Array.prototype.slice.call(document.querySelectorAll('.grupo-cidades'));

  function normalizar(texto) {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }

  if (busca) {
    busca.addEventListener('input', function () {
      var termo = normalizar(busca.value);
      var visiveis = 0;
      cidades.forEach(function (cidade) {
        var mostrar = !termo || normalizar(cidade.textContent).indexOf(termo) !== -1;
        cidade.hidden = !mostrar;
        if (mostrar) visiveis++;
      });
      grupos.forEach(function (grupo) {
        var algum = grupo.querySelector('.cidade:not([hidden])');
        grupo.hidden = !algum;
      });
      if (!termo) {
        resultado.textContent = '';
      } else if (visiveis === 1) {
        resultado.textContent = '1 município encontrado — já atendemos sua cidade.';
      } else if (visiveis > 1) {
        resultado.textContent = visiveis + ' municípios encontrados.';
      } else {
        resultado.textContent = 'Nenhum município com esse nome na lista. Consulte a cobertura abaixo.';
      }
    });
  }

  var form = document.getElementById('form-cobertura');
  if (form) {
    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      var cidade = document.getElementById('cidade-consulta').value.trim();
      var mensagem = 'Olá! Quero consultar se a Ciclonew atende coleta de pneus inservíveis em ' + cidade + '.';
      window.open('https://wa.me/5519996764474?text=' + encodeURIComponent(mensagem), '_blank', 'noopener');
    });
  }
})();
