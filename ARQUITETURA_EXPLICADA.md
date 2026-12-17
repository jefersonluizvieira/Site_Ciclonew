# 🏗️ ARQUITETURA E FLUXO DA APLICAÇÃO

## O Que Você Precisa Entender

Existem **3 partes principais** funcionando juntas:

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  NAVEGADOR (seu computador)                               │
│  ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓                                    │
│  ┌──────────────────────┐                                 │
│  │  FRONTEND WEB        │  (porta 5173)                   │
│  │  (React/Vite)        │  ← O que você vê no navegador  │
│  └──────────┬───────────┘                                 │
│             │ envia requisições                            │
│             │ (HTTP/JSON)                                  │
│             ↓                                              │
│  ┌──────────────────────┐                                 │
│  │  BACKEND API         │  (porta 3000)                   │
│  │  (Node.js/Express)   │  ← Processa lógica              │
│  └──────────┬───────────┘                                 │
│             │ escreve/lê dados                             │
│             │ (SQL)                                        │
│             ↓                                              │
│  ┌──────────────────────┐                                 │
│  │  BANCO DE DADOS      │  (porta 5432)                   │
│  │  (PostgreSQL)        │  ← Guarda dados                 │
│  └──────────────────────┘                                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Como Funciona o Fluxo

### Exemplo: Você faz login

```
1. Você digita email e senha na tela
   ↓
2. Frontend manda um HTTP request para backend
   POST http://localhost:3000/auth/login
   {
     "email": "motorista@teste.com",
     "password": "Teste@123"
   }
   ↓
3. Backend recebe, processa e consulta o banco
   SELECT * FROM motoristas WHERE email = 'motorista@teste.com'
   ↓
4. Backend valida a senha e cria um token
   ↓
5. Backend retorna resposta ao frontend
   {
     "token": "eyJhbGciOiJIUzI1NiIs...",
     "user": { "id": 1, "nome": "João Silva" }
   }
   ↓
6. Frontend guarda o token e redireciona para Dashboard
   ↓
7. Você vê o Dashboard! ✅
```

---

## Estrutura de Pastas

```
diario-bordo/
├── backend/                      ← PARTE 1: API/Servidor
│   ├── src/
│   │   ├── routes/              (caminhos da API)
│   │   ├── controllers/         (lógica de negócio)
│   │   ├── models/              (estrutura de dados)
│   │   └── middleware/          (processamento intermediário)
│   ├── .env                     (credenciais e configuração)
│   ├── package.json             (dependências)
│   └── server.js                (arquivo principal)
│
├── web/                         ← PARTE 2: Interface web
│   ├── src/
│   │   ├── components/          (pedaços de UI)
│   │   ├── pages/               (telas da aplicação)
│   │   ├── api.ts               (comunicação com backend)
│   │   └── App.tsx              (componente principal)
│   ├── package.json             (dependências)
│   └── vite.config.ts           (configuração Vite)
│
├── mobile/                      ← PARTE 3: App mobile (não precisa agora)
│   ├── src/
│   └── package.json
│
├── backend_schema.sql           ← Estrutura do banco de dados
└── README.md                    ← Documentação

```

---

## O Que Cada Terminal Faz

Você vai ter **3 terminais abertos ao mesmo tempo**:

```
TERMINAL 1 (Backend)
├─ cd backend
├─ npm install
└─ npm run dev
   └─ Escuta na porta 3000
      Processa requisições da web
      Fala com o banco de dados
      
TERMINAL 2 (Frontend)
├─ cd web
├─ npm install
└─ npm run dev
   └─ Escuta na porta 5173
      Renderiza a interface
      Envia requisições ao backend
      
TERMINAL 3 (Utilitário)
└─ Usado para:
   - Rodar comandos curl (teste)
   - Interagir com banco de dados
   - Criar usuários via API
   
NAVEGADOR (seu olho)
└─ Acessa http://localhost:5173
   Interage com a interface web
```

---

## Portas Explicadas

| Porta | O que é | URL de acesso |
|-------|---------|---------------|
| **3000** | Backend API | `http://localhost:3000` |
| **5173** | Frontend Web | `http://localhost:5173` |
| **5432** | PostgreSQL | `localhost:5432` (sem http, é banco interno) |

---

## Quando Você Faz Login - Passo a Passo Técnico

```
VOCÊ no navegador
│
├─ 1. Digita email + senha
├─ 2. Clica no botão "Entrar"
│
└─ FRONTEND (web) recebe o clique
   │
   ├─ 3. Pega email e senha do formulário
   ├─ 4. Envia HTTP POST para http://localhost:3000/auth/login
   │   Corpo: { email, password }
   │
   └─ BACKEND (nodejs) recebe
      │
      ├─ 5. Valida o email
      ├─ 6. Busca no banco: SELECT * FROM usuarios WHERE email = ?
      │
      └─ BANCO DE DADOS (PostgreSQL)
         │
         ├─ 7. Procura o email nas tabelas
         └─ 8. Retorna dados do usuário
      
      │
      ├─ 9. Backend compara as senhas
      ├─ 10. Se correto, cria um TOKEN (string especial)
      ├─ 11. Retorna resposta HTTP 200 com o token
      │
      └─ FRONTEND recebe resposta
         │
         ├─ 12. Salva o token na memória do navegador
         ├─ 13. Redireciona para /dashboard
         │
         └─ VOCÊ VENDO O DASHBOARD ✅
```

---

## O Arquivo `.env` - Credenciais

Você vai criar um arquivo chamado `.env` na pasta `backend/`:

```env
# Credenciais do Banco de Dados
DB_USER=postgres
DB_PASSWORD=postgres          # Sua senha do PostgreSQL
DB_HOST=localhost             # Computador local
DB_PORT=5432                  # Porta padrão PostgreSQL
DB_NAME=diario_bordo_db       # Nome do banco

# Segurança
JWT_SECRET=sua_chave_secreta_aqui_12345

# Email (opcional por enquanto)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=seu_email@gmail.com
EMAIL_PASSWORD=sua_senha_especial

# Configuração do servidor
PORT=3000
NODE_ENV=development
```

Este arquivo **NÃO** é compartilhado com ninguém! Ele tem suas senhas!

---

## Comandos Que Você Vai Usar

### Backend
```bash
# Entrar na pasta
cd backend

# Instalar dependências (primeira vez)
npm install

# Rodar em desenvolvimento
npm run dev
```

### Frontend
```bash
# Entrar na pasta
cd web

# Instalar dependências (primeira vez)
npm install

# Rodar em desenvolvimento
npm run dev
```

### Banco de Dados (via terminal separado)
```bash
# Conectar ao PostgreSQL
psql -U postgres -d diario_bordo_db

# Ver tabelas
\dt

# Ver dados de uma tabela
SELECT * FROM motoristas;

# Sair
\q
```

---

## O Que Vai Acontecer Quando Tudo Estiver Rodando

### Terminal 1 (Backend)
```
✨ Servidor rodando na porta 3000
Database connected successfully
Ready to receive requests
```

### Terminal 2 (Frontend)
```
VITE v5.2.0  ready in 245 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

### Seu Navegador
```
[Você vê a tela de LOGIN]
Email: motorista@teste.com
Senha: Teste@123
[Botão ENTRAR]
```

### Depois de fazer login
```
[Você vê o DASHBOARD]
├─ Diário de Bordo
├─ Checklist
├─ Relatórios
└─ Perfil
```

---

## Ordem de Inicialização (importante!)

1. **PRIMEIRO**: Terminal 1 - Backend
   ```bash
   cd backend && npm run dev
   ```

2. **DEPOIS**: Terminal 2 - Frontend
   ```bash
   cd web && npm run dev
   ```

3. **DEPOIS**: Terminal 3 (opcional) - Utilitários
   ```bash
   curl http://localhost:3000/health
   ```

4. **DEPOIS**: Navegador
   ```
   http://localhost:5173
   ```

---

## Resumo para Desastre Mental

**TL;DR (Very Short Version)**:

- **Node.js + PostgreSQL instalados?** → Precisa ser SIM
- **Arquivo .env preenchido?** → Precisa ser SIM
- **Backend rodando?** → `npm run dev` na pasta backend
- **Frontend rodando?** → `npm run dev` na pasta web
- **Acessar?** → http://localhost:5173 no navegador

Feito! 🎉

---

**Pronto! Você agora entende a arquitetura!** 🏗️

Próximo passo: Seguir o guia `GUIA_PASSO_A_PASSO_DETALHADO.md`
