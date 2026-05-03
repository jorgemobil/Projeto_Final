# Sax Progress API

Esta é uma API REST para acompanhamento da progressão de alunos de saxofone. Permite registro de instrutores e alunos, gerenciamento de lições e acompanhamento do progresso dos alunos.

## Funcionalidades

- **Registro de Instrutor e Aluno**: Permite criar contas para instrutores e alunos.
- **Autenticação**: Login com JWT para instrutores e alunos.
- **Gerenciamento de Alunos**: Instrutores podem buscar todos os alunos ou dados específicos de um aluno.
- **Gerenciamento de Lições**: Instrutores podem criar e listar lições.
- **Registro de Lições Realizadas**: Instrutores podem registrar lições já tomadas pelos alunos.
- **Acompanhamento de Progresso**: Alunos podem consultar seu próprio progresso; instrutores podem consultar o progresso de qualquer aluno.

## Regras de Acesso

- **Instrutores**: Acesso total a todas as funcionalidades.
- **Alunos**: Apenas consulta ao próprio progresso.

## Tecnologias Utilizadas

- Node.js
- Express.js
- JWT para autenticação
- bcryptjs para hash de senhas
- Swagger para documentação da API
- Banco de dados em memória (arrays)

## Instalação

1. Clone o repositório.
2. Instale as dependências: `npm install`
3. Inicie o servidor: `npm start` ou `npm run dev` para desenvolvimento.

## Uso

O servidor roda na porta 3000 por padrão.

### Endpoints Principais

- `POST /auth/register`: Registrar usuário
- `POST /auth/login`: Login
- `GET /students`: Listar alunos (instrutores)
- `GET /students/:id`: Buscar aluno por ID (instrutores)
- `POST /lessons`: Criar lição (instrutores)
- `GET /lessons`: Listar lições (instrutores)
- `POST /students/:id/lessons`: Registrar lição para aluno (instrutores)
- `GET /progress/:id`: Consultar progresso do aluno

### Documentação da API

Acesse `/api-docs` para visualizar a documentação Swagger da API.

## Estrutura do Projeto

- `controllers/`: Controladores da API
- `models/`: Modelos de dados
- `routes/`: Definições de rotas
- `services/`: Lógica de negócio
- `middleware/`: Middleware de autenticação
- `resources/`: Arquivos de recursos, incluindo swagger.json