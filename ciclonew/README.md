# Ciclonew Reciclagem — site (Etapa 1)

Protótipo estático da Home. Abrir `index.html` no navegador ou servir a pasta com qualquer servidor estático.

## Dados confirmados
- Razão social: Ciclonew Reciclagem Ltda · CNPJ 60.236.574/0002-76
- Unidade: Guaxupé, MG · Matriz: Mogi Mirim, SP
- WhatsApp: (19) 99676-4474 · https://wa.me/5519996764474
- E-mail: ciclonewreciclagemltda@gmail.com
- Domínio: ciclonewreciclagem.com.br
- Capacidade: 120–600 t/mês recebidas · 300 t/mês processadas · 300 t/mês transferidas entre filiais

## Estrutura
```
ciclonew/
├── index.html          Home (hero, números, pilares, cobertura, diferenciais, processo, CTA)
├── css/styles.css      design system e responsividade
├── js/main.js          menu mobile
└── assets/             logo e fotos reais da operação
```

## Imagens
As fotos usadas vieram de `D:\Documentos\BARAO_PNEUS\Imagens\Fotos slide`:
- `coleta.png` — caminhão com pneus (hero e cobertura)
- `pirolise.jpg` — equipamento de processamento
- `borracha-moida.jpg` — borracha reciclada
- Guardadas também `borracha-triturada.jpg` e `pecas-pneu.png` para as próximas páginas.
- As demais imagens da pasta são stock genérico e **não** foram usadas como se fossem da empresa.

## Próximas etapas
1. Serviços (`/servicos`) — fluxo, accordion, capacidade, formulário inline.
2. Contato (`/contato`) — form condicional por perfil, FAQ, WhatsApp.
3. Ambiental e Municípios — legislação, cadeia, mapa com pins.
4. SEO técnico (schema, sitemap, robots, OG) e migração para Next.js.
5. Validação com Playwright e deploy.

## Pendências de conteúdo
- Lista de municípios atendidos (com coordenadas, se houver mapa).
- PDFs: licença ambiental e modelo de certificado de destinação.
- 2–3 depoimentos reais de gestores/empresas e logos de parceiros.
- Fotos adicionais da operação (equipe, pátio, armazenamento).
