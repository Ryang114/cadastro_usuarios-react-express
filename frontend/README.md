# 👥 Cadastro de Usuários (CRUD) — v2

Evolução do projeto de cadastro de usuários feito originalmente para um processo seletivo. A aplicação permite **cadastrar, listar, editar e remover** usuários.

Nesta versão, o **frontend foi refeito com React + Vite + Tailwind CSS**, e o objetivo principal é **aprender e praticar o Tailwind CSS** dentro de um projeto React real. O **backend também foi refeito**, com as mesmas tecnologias da v1 (Node.js + Express + CORS), agora seguindo a **arquitetura MVC** para manter o código organizado e com **banco de dados MySQL** (via XAMPP) no lugar dos dados em memória.

---

## 📌 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Objetivos de aprendizado](#-objetivos-de-aprendizado)
- [Tecnologias](#-tecnologias)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Como executar](#-como-executar)
- [API (backend)](#-api-backend)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura do backend (MVC)](#-arquitetura-do-backend-mvc)
- [Arquitetura do frontend](#-arquitetura-do-frontend)
- [Comparação v1 x v2](#-comparação-v1-x-v2)
- [Roadmap](#-roadmap)
- [Observações](#-observações)
- [Autor](#-autor)

---

## 📖 Sobre o projeto

Cada usuário possui:

| Campo        | Tipo   | Descrição                          |
| ------------ | ------ | ---------------------------------- |
| `id`         | number | Identificador único do usuário     |
| `nome`       | string | Nome do usuário                    |
| `email`      | string | E-mail do usuário                  |
| `nascimento` | string | Data no formato `AAAA-MM-DD`       |

A tela é dividida em duas partes: um **formulário** (cadastrar/atualizar) e uma **lista de cards** com os usuários, cada um com os botões **Editar** e **Excluir**.

---

## 🎯 Objetivos de aprendizado

- Entender a filosofia **utility-first** do Tailwind CSS.
- Aprender a usar Tailwind **junto com React** (classes no JSX, componentes reutilizáveis).
- Praticar **responsividade** com prefixos (`sm:`, `md:`, `lg:`).
- Praticar **estados visuais** com variantes (`hover:`, `focus:`, `disabled:`).
- Personalizar o tema (cores, fontes) com a configuração do Tailwind.
- Consolidar conceitos de React: componentes, props, `useState`, `useEffect` e consumo de API.

---

## 🛠️ Tecnologias

**Frontend**
- [React](https://react.dev/) — biblioteca de interface
- [Vite](https://vitejs.dev/) — ferramenta de build e servidor de desenvolvimento
- [Tailwind CSS](https://tailwindcss.com/) — estilização com classes utilitárias
- JavaScript (ES6+)

**Backend (refeito com MVC)**
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/) 5
- [CORS](https://www.npmjs.com/package/cors)
- [MySQL](https://www.mysql.com/) — banco de dados, executado pelo [XAMPP](https://www.apachefriends.org/)

---

## 📁 Estrutura de pastas

```
projeto/
├── back-end/                # API Express organizada em MVC
│   ├── models/              # Acesso ao MySQL (ex.: Pessoa)
│   ├── controllers/         # Lógica de cada rota (req → res)
│   ├── routes/              # Definição das rotas e ligação com controllers
│   └── server.js            # Ponto de entrada: configura Express, CORS e rotas
├── front-end/               # Frontend React + Vite + Tailwind
│   ├── public/
│   ├── src/
│   │   ├── components/      # Componentes reutilizáveis (ex.: formulário, card)
│   │   ├── services/        # Chamadas à API
│   │   ├── App.jsx          # Componente raiz
│   │   ├── main.jsx         # Ponto de entrada do React
│   │   └── index.css        # Importação do Tailwind
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── package.json             # Dependências do backend
├── .gitignore
└── README.md
```

> ℹ️ As estruturas de `front-end/src` e `back-end/` são as planejadas e podem evoluir (nomes de pastas e arquivos podem mudar) conforme o desenvolvimento.

---

## 🚀 Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (já vem com o Node)
- [XAMPP](https://www.apachefriends.org/) (para rodar o MySQL)

### 1. Banco de dados (MySQL)

1. Abra o **XAMPP Control Panel** e inicie o módulo **MySQL**.
2. Acesse o **phpMyAdmin** (`http://localhost/phpmyadmin`) e crie o banco e a tabela de usuários.
3. Configure os dados de conexão (host, usuário, senha e nome do banco) no backend.

> ℹ️ Nome do banco, estrutura da tabela e forma de configurar a conexão ainda serão definidos no desenvolvimento do backend; atualize esta seção quando estiverem prontos.

### 2. Backend

Na raiz do projeto:

```bash
npm install
node back-end/server.js
```

O servidor inicia em **http://localhost:3000**.

### 3. Frontend

Em outro terminal:

```bash
cd front-end
npm install
npm run dev
```

O Vite mostra no terminal o endereço da aplicação (normalmente **http://localhost:5173**).

> ⚠️ O MySQL (XAMPP) e o backend precisam estar rodando para o frontend carregar e salvar os usuários.

### Criando o frontend do zero (referência)

Caso queira recriar o projeto do começo:

```bash
npm create vite@latest front-end -- --template react
cd front-end
npm install
npm install tailwindcss @tailwindcss/vite
```

Depois, registre o plugin do Tailwind no `vite.config.js` e adicione `@import "tailwindcss";` no `src/index.css`. Consulte a [documentação oficial de instalação com Vite](https://tailwindcss.com/docs/installation/using-vite) para o passo a passo atualizado.

---

## 🔌 API (backend)

URL base: `http://localhost:3000`

> ℹ️ Rotas da v1, usadas como referência. Ao refazer o backend em MVC, mantenha este contrato (ou atualize esta tabela e o frontend) para os dois lados continuarem compatíveis.

| Método   | Rota           | Descrição                  | Resposta                      |
| -------- | -------------- | -------------------------- | ----------------------------- |
| `GET`    | `/pessoas`     | Lista todos os usuários    | `200` + array de usuários     |
| `POST`   | `/pessoa`      | Cria um usuário            | `201` + usuário criado        |
| `PUT`    | `/pessoa/:id`  | Atualiza um usuário        | `200` + usuário / `404`       |
| `DELETE` | `/pessoa/:id`  | Remove um usuário          | `204` sem conteúdo            |

**Exemplo de corpo (`POST` e `PUT`):**

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "nascimento": "1998-05-20"
}
```

---

## ✅ Funcionalidades

- [ ] Listar usuários cadastrados
- [ ] Cadastrar novo usuário
- [ ] Editar usuário existente
- [ ] Excluir usuário (com confirmação)
- [ ] Formatação da data de nascimento (`AAAA-MM-DD` → `DD/MM/AAAA`)
- [ ] Validação de e-mail e campos no formulário
- [ ] Feedback visual (carregando, erro, sucesso)
- [ ] Layout totalmente responsivo
- [ ] Tema/cores personalizados no Tailwind

> As cinco primeiras já existiam na v1 e serão reimplementadas em React/MVC (marque conforme concluir). As demais são melhorias planejadas.

---

## 🏛️ Arquitetura do backend (MVC)

Na v1, rotas, lógica e dados ficavam todos no `server.js`. Na v2, cada responsabilidade ganha seu lugar:

| Camada       | Pasta          | Responsabilidade                                                      |
| ------------ | -------------- | --------------------------------------------------------------------- |
| **Model**      | `models/`      | Representa o usuário e conversa com o MySQL (listar, criar, atualizar, remover) |
| **Controller** | `controllers/` | Recebe a requisição, chama o model e devolve a resposta (status + JSON) |
| **Routes**     | `routes/`      | Liga cada rota (`GET /pessoas`, `POST /pessoa`...) ao controller certo  |

> No MVC de API, a camada **View** é o próprio JSON devolvido ao frontend, já que a interface fica no React.

**Fluxo de uma requisição:** `Frontend (fetch)` → `routes` → `controller` → `model` → `controller` → resposta JSON → `Frontend`.

---

## 🧱 Arquitetura do frontend

A interface é dividida em componentes React. Divisão planejada:

| Componente        | Responsabilidade                                              |
| ----------------- | ------------------------------------------------------------- |
| `App`             | Guarda o estado geral (lista de usuários, usuário em edição)  |
| `UserForm`        | Formulário de cadastro/edição                                 |
| `UserList`        | Percorre a lista e renderiza os cards                         |
| `UserCard`        | Exibe um usuário com botões Editar e Excluir                  |
| `services/api.js` | Funções que chamam o backend (`fetch`)                        |

**Fluxo de dados:** `App` busca os usuários na API (`useEffect`), guarda no estado (`useState`) e passa os dados e funções para os filhos via **props**.

---

## 🔄 Comparação v1 x v2

| Aspecto           | v1                         | v2                                   |
| ----------------- | -------------------------- | ------------------------------------ |
| Frontend          | HTML + CSS + JS puro       | React + Vite                         |
| Estilização       | `style.css` com variáveis  | Tailwind CSS                         |
| Renderização      | `<template>` + DOM manual  | Componentes + estado (`useState`)    |
| Servidor de dev   | Live Server                | Vite (`npm run dev`)                 |
| Backend           | Node + Express             | Node + Express                       |
| Arquitetura (back)| Tudo em um `server.js`     | MVC (models, controllers, routes)    |
| Dados             | Array em memória           | MySQL (via XAMPP)                    |

---

## 🗺️ Roadmap

**Frontend (foco atual)**
- [X] Criar projeto com Vite e instalar Tailwind
- [ ] Montar o layout base (cabeçalho, formulário, lista)
- [] Criar os componentes `UserForm`, `UserList` e `UserCard`
- [ ] Integrar com a API (listar, criar, editar, excluir)
- [ ] Estilizar com Tailwind (cores, espaçamento, hover, focus)
- [ ] Tornar o layout responsivo
- [ ] Validação de formulário e mensagens de erro
- [ ] Estados de carregamento e erro

**Backend (refeito com MVC)**
- [ ] Separar o código em `models`, `controllers` e `routes`
- [ ] Manter as rotas do CRUD funcionando (ou atualizar o contrato com o frontend)
- [ ] Validação de dados no servidor
- [ ] Criar o banco e a tabela de usuários no MySQL (XAMPP)
- [ ] Conectar o backend ao MySQL e trocar o array em memória pelo banco

---

## 📝 Observações

- Na v1, os dados ficavam **na memória do servidor** e eram perdidos ao reiniciar. Na v2, os dados ficam salvos no **MySQL**, então persistem entre reinicializações.
- O backend precisa manter o **CORS habilitado** (como na v1), para o frontend (Vite, porta diferente) conseguir acessá-lo.
- Este é um projeto de estudo; o foco é o aprendizado de **React + Tailwind**.

---

## 👤 Autor

**Ryan Gomes Peçanha**
GitHub: [@Ryang114](https://github.com/Ryang114)