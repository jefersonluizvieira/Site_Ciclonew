# Ciclonew Reciclagem — site institucional

Site estático (HTML/CSS/JS, sem dependências) da Ciclonew Reciclagem Ltda.
Estado atual: protótipo em teste local — Home, Serviços, Contato, Ambiental, Sobre e Municípios prontas; domínio ainda não registrado e site ainda não publicado.

## Testar localmente
Opção simples: abrir `index.html` no navegador.
Opção recomendada (servidor local, igual ao ambiente publicado):

```powershell
cd "D:\Área de Trabalho\Projetos\site"
python -m http.server 8000
```

Depois abrir http://localhost:8000 no navegador. Para parar, `Ctrl+C` no terminal.

## Dados confirmados
- Razão social: Ciclonew Reciclagem Ltda · CNPJ 60.236.574/0002-76
- Unidade: Guaxupé, MG · Matriz: Mogi Mirim, SP
- WhatsApp: (19) 99676-4474 · https://wa.me/5519996764474
- E-mail: ciclonewreciclagemltda@gmail.com
- Publicado em https://ciclonewreciclagem.pages.dev (Cloudflare Pages, gratuito, desde 18/12/2026; cada push na master republica automaticamente)
- Domínio pretendido: ciclonewreciclagem.com.br (ainda não registrado; ligar ao mesmo projeto Pages se/quando a empresa pagar o registro)
- Capacidade (confirmada em 17/12/2026): 120–600 t/mês recebidas · 300 t/mês processadas · 300 t/mês transferidas entre filiais

## Estrutura
```
site/
├── index.html          Home (hero, números, pilares, cobertura, diferenciais, processo, CTA)
├── servicos.html       Serviços (processo, etapas, capacidade, público, documentação, formulário WhatsApp, parceiros)
├── contato.html        Contato (perfil adaptativo, formulário WhatsApp, canais diretos, FAQ)
├── municipios.html     Municípios (42 atendidos, busca, cobertura, consulta WhatsApp)
├── sobre.html          Sobre (operação, números, unidades, diferenciais)
├── ambiental.html      Impacto Ambiental (riscos, legislação, cadeia, impacto, documentação)
├── css/
│   ├── styles.css      design system e responsividade
│   └── servicos.css    estilos da página de serviços
├── js/
│   ├── main.js         menu mobile
│   └── servicos.js     formulário → WhatsApp
├── assets/             logo, fotos da operação e logos de parceiros
└── docs/
    └── briefing-site-ciclonew.docx   briefing original do projeto
```

## Plano de evolução (análise de 17/12/2026)
- **Fase A — higiene do repositório** (feita): remoção de arquivos estranhos, site na raiz, `.gitignore`, este README.
- **Fase B — correções da base** (feita): imagens WebP otimizadas com dimensões/srcset, logo recortada (189 KB → 18 KB), favicon próprio, contraste corrigido, SEO técnico (schema.org, sitemap, robots, OG absoluto, página 404), formulário com consentimento LGPD e validação `:user-invalid`, navegação Home → Serviços. Canonical/sitemap/OG já apontam para o domínio futuro; enquanto ele não é registrado, o teste é local.
- **Fase C — páginas que faltam**: Contato, Ambiental, Sobre e Municípios (feitas) — Fase C completa.
- **Fase D — publicação**: site no ar em ciclonewreciclagem.pages.dev (gratuito); domínio .com.br e Search Console quando a empresa decidir.

## Pendências de conteúdo
- Lista de municípios atendidos.
- PDFs: licença ambiental e modelo de certificado de destinação.
- Depoimentos reais e confirmação/autorização das logos de parceiros.
- Fotos adicionais da operação em alta resolução (hero atual é pequeno).
