(function(){
  var frases=[
    'Olá! Eu sou o mascote da Ciclonew. Precisa descartar pneus?',
    'Coleta programada para prefeituras e empresas. Quer saber como funciona?',
    'Atendemos 42 municípios. O seu está na lista?',
    'Clique em mim que eu te mostro os atalhos!'
  ];
  var wrap=document.createElement('div');wrap.className='mascote';
  wrap.innerHTML='<div class="mascote-balao" role="status"></div>'+
   '<div class="mascote-menu" hidden><button class="mascote-fechar" aria-label="Fechar">×</button>'+
   '<h3>Oi! Como posso ajudar?</h3><p>Escolha um atalho:</p>'+
   '<a href="servicos.html">🚛 Quero coleta de pneus</a>'+
   '<a href="municipios.html">📍 Minha cidade é atendida?</a>'+
   '<a href="ambiental.html">🌱 Documentação e meio ambiente</a>'+
   '<a href="https://wa.me/5519996764474" target="_blank" rel="noopener">💬 Chamar no WhatsApp</a><a href="contato.html">✉️ Página de contato</a></div>'+
   '<button class="mascote-btn" aria-label="Abrir ajuda do mascote Ciclonew"><img src="assets/mascote-ciclonew.png" alt="Mascote Ciclonew: pneu de capacete e colete verde acenando"></button>';
  document.body.appendChild(wrap);
  var balao=wrap.querySelector('.mascote-balao'),menu=wrap.querySelector('.mascote-menu'),btn=wrap.querySelector('.mascote-btn');
  var i=0;balao.textContent=frases[0];
  var timer=setInterval(function(){i=(i+1)%frases.length;balao.textContent=frases[i];},6000);
  btn.addEventListener('click',function(){menu.hidden=!menu.hidden;balao.hidden=!menu.hidden;clearInterval(timer);});
  wrap.querySelector('.mascote-fechar').addEventListener('click',function(){menu.hidden=true;balao.hidden=false;});
})();
