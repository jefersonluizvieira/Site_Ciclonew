# 📖 GUIA PASSO A PASSO - DO ZERO ATÉ A APLICAÇÃO RODANDO

> Este guia foi feito para você que está **completamente perdido** e **não sabe por onde começar**. Vamos juntos! 🚀



## 🎯 O QUE VAI ACONTECER?

Você vai fazer **3 coisas principais**:

1. **Preparar seu computador** - Instalar programas necessários (Node.js, PostgreSQL)
2. **Baixar o projeto** - Pegar o código da aplicação
3. **Rodar tudo** - Backend + Frontend funcionando no seu navegador

**Tempo total**: ~45-60 minutos (dependendo da sua internet)

---

# PARTE 1️⃣: PREPARAR SEU COMPUTADOR

## ⚠️ PRÉ-REQUISITOS - O QUE VOCÊ PRECISA

Você precisa de **3 coisas**:

| Nome | O que é | Por quê |
|------|---------|--------|
| **Node.js + npm** | Runtime JavaScript | Para rodar o backend e frontend |
| **PostgreSQL** | Banco de dados | Para guardar dados da aplicação |
| **Git** | Controle de versão | Para baixar o código do projeto |

### ✅ Verificar se você já tem

Abra seu **terminal/PowerShell/Prompt de Comando** e digite:

```bash
node --version
```

Se aparecer um número tipo `v18.0.0` ou maior → **Você já tem Node.js!** ✅

```bash
npm --version
```

Se aparecer um número tipo `9.0.0` ou maior → **Você já tem npm!** ✅

```bash
psql --version
```

Se aparecer `psql (PostgreSQL) 12.x` ou maior → **Você já tem PostgreSQL!** ✅

---

## 🪟 WINDOWS

### Passo 1: Instalar Node.js

1. Acesse: **https://nodejs.org/en**
2. Clique em **"Download LTS"** (versão mais estável)
3. Você vai baixar um arquivo `.msi`
4. **Clique 2x no arquivo** para instalar
5. Siga o instalador:
   - Clique **"Next"** em todas as telas
   - Na tela que pede "Tools for Native Modules", deixe marcado
   - Clique **"Install"** no final
6. **Feche o instalador** quando terminar

**Verificar se funcionou**:
- Abra **PowerShell** (clique em Windows, digite "PowerShell")
- Digite: `node --version`
- Deve aparecer algo como `v18.0.0` ou maior ✅

### Passo 2: Instalar PostgreSQL

1. Acesse: **https://www.postgresql.org/download/windows/**
2. Clique em **"Download"** na versão mais recente (14+)
3. Execute o arquivo `.exe` baixado
4. Siga o instalador:
   - Clique **"Next"** em todas as telas
   - **IMPORTANTE**: Quando pedir "Password" para o user `postgres`, guarde essa senha! Você vai precisar depois!
   - Deixe a porta como **5432** (padrão)
5. No final, **deixe marcado "Launch Stack Builder"** (opcional, pode desmarcar)

**Verificar se funcionou**:
- Abra PowerShell e digite: `psql --version`
- Deve aparecer algo como `psql (PostgreSQL) 14.x`

### Passo 3: Instalar Git

1. Acesse: **https://git-scm.com/download/win**
2. O download começa automaticamente
3. Execute o arquivo `.exe`
4. Siga o instalador com cliques **"Next"** (padrões estão bons)

---

## 🍎 MACOS

### Passo 1: Instalar Homebrew (se não tiver)

Abra o **Terminal** (Cmd + Space, digita "Terminal"):

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Siga as instruções na tela.

### Passo 2: Instalar Node.js via Homebrew

```bash
brew install node
```

Aguarde terminar. Isso instala Node.js + npm.

**Verificar**:
```bash
node --version
npm --version
```

### Passo 3: Instalar PostgreSQL via Homebrew

```bash
brew install postgresql
```

Depois, inicie o PostgreSQL:

```bash
brew services start postgresql
```

**Verificar**:
```bash
psql --version
```

### Passo 4: Criar um usuário PostgreSQL com senha

```bash
psql postgres
```

Dentro do prompt SQL:

```sql
CREATE ROLE postgres WITH LOGIN PASSWORD 'postgres';
ALTER ROLE postgres CREATEDB;
\q
```

---

## 🐧 LINUX (Ubuntu/Debian)

### Passo 1: Atualizar sistema

```bash
sudo apt update
sudo apt upgrade -y
```

### Passo 2: Instalar Node.js

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

**Verificar**:
```bash
node --version
npm --version
```

### Passo 3: Instalar PostgreSQL

```bash
sudo apt install -y postgresql postgresql-contrib
```

Inicie o serviço:

```bash
sudo service postgresql start
```

**Verificar**:
```bash
psql --version
```

---

# PARTE 2️⃣: BAIXAR E PREPARAR O PROJETO

## Passo 1: Preparar pasta do projeto

Escolha um lugar no seu computador para guardar o projeto. Vou usar `C:\Users\SeuUsuario\Projetos` como exemplo (Windows) ou `/Users/SeuUsuario/Projetos` (Mac/Linux).

**Windows (PowerShell)**:
```bash
mkdir C:\Users\SeuUsuario\Projetos
cd C:\Users\SeuUsuario\Projetos
```

**Mac/Linux (Terminal)**:
```bash
mkdir ~/Projetos
cd ~/Projetos
```

## Passo 2: Baixar o projeto com Git

Assuma que você tem o repositório Git (ou os arquivos em ZIP).

**Se tiver o link do repositório Git**:
```bash
git clone https://seu-repositorio-aqui.git
cd diario-bordo
```

**Se tiver um arquivo ZIP**:
1. Extraia o arquivo
2. Entre na pasta extraída:
   ```bash
   cd diario-bordo
   ```

Dentro dessa pasta, você deve ver:
```
diario-bordo/
├── backend/
├── web/
├── mobile/
├── backend_schema.sql
└── ... outros arquivos
```

---

# PARTE 3️⃣: CONFIGURAR O BANCO DE DADOS

## Passo 1: Criar o banco de dados

Abra um terminal/PowerShell **novo** e execute:

```bash
psql -U postgres -c "CREATE DATABASE diario_bordo_db;"
```

Se pedir senha, digite a senha que você configurou durante a instalação do PostgreSQL.

**Verificar**:
```bash
psql -U postgres -l
```

Você deve ver `diario_bordo_db` listado.

## Passo 2: Criar as tabelas

Ainda no terminal, dentro da pasta do projeto:

```bash
psql -U postgres -d diario_bordo_db < backend_schema.sql
```

Isso cria todas as tabelas necessárias! ✅

---

# PARTE 4️⃣: CONFIGURAR E RODAR O BACKEND

## Passo 1: Entrar na pasta backend

```bash
cd backend
```

Você agora está em: `diario-bordo/backend`

## Passo 2: Instalar dependências

```bash
npm install
```

Isso pode demorar 2-3 minutos. Deixa rodar. Você vai ver mensagens de progresso.

## Passo 3: Criar arquivo `.env`

Na pasta `backend`, crie um arquivo chamado `.env` com o conteúdo:

```env
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=diario_bordo_db
JWT_SECRET=sua_chave_super_secreta_aqui_12345
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=seu_email@gmail.com
EMAIL_PASSWORD=sua_senha_especial
EMAIL_TO_ADMIN=admin@empresa.com
PORT=3000
NODE_ENV=development
```

**IMPORTANTE**: 
- Se você colocou uma senha diferente no PostgreSQL, mude `DB_PASSWORD`
- Se quer usar Email, preencha os campos `EMAIL_*` (por enquanto, pode deixar qualquer valor)

## Passo 4: Rodar o backend

```bash
npm run dev
```

Você deve ver algo como:

```
✨ Servidor rodando na porta 3000
ou
🚀 Backend iniciado com sucesso!
ou
Listening on port 3000
```

**DEIXE RODANDO!** Não feche essa janela do terminal.

✅ **Backend está OK!**

---

# PARTE 5️⃣: CONFIGURAR E RODAR O FRONTEND WEB

## Passo 1: Abrir UMA NOVA ABA DO TERMINAL

**IMPORTANTE**: Deixe o backend rodando na outra aba!

Na nova aba, volte para a pasta raiz:

```bash
cd .. 
cd web
```

Você agora está em: `diario-bordo/web`

## Passo 2: Instalar dependências

```bash
npm install
```

Isso pode demorar 2-3 minutos.

## Passo 3: Rodar o frontend

```bash
npm run dev
```

Você deve ver algo como:

```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

## Passo 4: Acessar no navegador

1. Abra seu navegador (Chrome, Firefox, etc)
2. Digite na barra de endereços: **http://localhost:5173**
3. Você deve ver a aplicação carregando! 🎉

---

# PARTE 6️⃣: PRIMEIRO ACESSO À APLICAÇÃO

## Criar um motorista (usuário)

Abra **OUTRA ABA DO TERMINAL** (deixe backend e frontend rodando):

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "motorista@teste.com",
    "password": "Teste@123",
    "nome": "João Silva",
    "matricula": "MTR001"
  }'
```

Você deve receber uma resposta com:
```json
{
  "message": "Usuário registrado com sucesso",
  "user": { ... }
}
```

## Fazer login na web

1. Na aba do navegador onde está http://localhost:5173
2. Você deve ver uma tela de **Login**
3. Digite:
   - Email: `motorista@teste.com`
   - Senha: `Teste@123`
4. Clique em **"Entrar"**

Se tudo funcionou, você vê o **Dashboard** da aplicação! 🎉

---

# 🔍 CHECKLIST FINAL

Verifique se tudo está funcionando:

- [ ] Terminal 1: Backend rodando em `http://localhost:3000` ✅
- [ ] Terminal 2: Frontend rodando em `http://localhost:5173` ✅
- [ ] Terminal 3: Conseguiu registrar um usuário com `curl` ✅
- [ ] Navegador: Fez login na aplicação ✅
- [ ] Você vê o Dashboard da aplicação ✅

---

# 🆘 PROBLEMAS COMUNS

### "Comando node não encontrado"
→ Node.js não foi instalado corretamente. **Reinicie seu computador** após instalar e tente novamente.

### "Conexão recusada na porta 3000"
→ Backend não está rodando. Volte ao terminal do backend e verifique se há erros. Se tiver erro de banco de dados, verifique credenciais em `.env`.

### "Conexão recusada no PostgreSQL"
→ PostgreSQL não está rodando.
- **Windows**: Abra "Services" (Digite Win+R, `services.msc`), procure "postgresql", clique direito e "Start"
- **Mac**: `brew services start postgresql`
- **Linux**: `sudo service postgresql start`

### "Porta 5173 já está em uso"
→ Outra aplicação está usando essa porta. Feche outras abas ou reinicie seu computador.

### "CORS Error" no navegador
→ O frontend não consegue acessar o backend. Verifique se o backend está rodando na porta 3000.

---

# 📞 PRÓXIMOS PASSOS

Quando tudo estiver funcionando:

1. **Testar o fluxo**: Dashboard → Diário de Bordo → Preencher formulário
2. **Explorar a interface**: Veja todos os menus e funcionalidades
3. **Ler a documentação completa**: Arquivo `README_COMPLETO.md`

---

**Parabéns! 🎉 Você está pronto para começar!**

Qualquer dúvida em cada passo, me chama! 👋
