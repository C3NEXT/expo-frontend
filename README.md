
<h1 align="center">Next</h1>

<p align="center">
  Projeto desenvolvido durante a disciplina de Programação Web e Mobile.
</p>

<p align="center">
  <a href="#-documentação">Documentação</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-projeto">Projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#️-funcionalidades">Funcionalidades</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-fluxo-do-sistema">Fluxo do Sistema</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#️-arquitetura-c4-model">Arquitetura (C4 Model)</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-como-rodar-o-projeto">Como Rodar o Projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-credenciais-de-acesso">Credenciais de Acesso</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-estrutura-do-projeto">Estrutura do Projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-integrantes">Integrantes</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-licença">Licença</a>
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/static/v1?label=license&message=MIT&color=49AA26&labelColor=000000">
</p>

<br>

<p align="center">
  <img alt="Logo Next" src="assets/images/logo-next.jpg" width="100%">
</p>

## 🌐 Documentação

- 📄 **Documentação em PDF**: [Clique aqui para acessar](documentacao/expo_frontend.pdf)

## 💻 Projeto

A Next é um sistema desenvolvido para gerenciamento e venda de carros seminovos, criado com o objetivo de aplicar conceitos avançados de Análise e Projeto de Software em um cenário real.

Originalmente desenvolvido com Next.js, o projeto foi adaptado para React Native com Expo, utilizando Expo Router para gerenciamento de rotas e Zustand para gerenciamento de estado global, mantendo a integração com o backend serverless (Cloud Code) hospedado no Back4App.

Esta versão preserva as funcionalidades do sistema original e as boas práticas de desenvolvimento, organização e escalabilidade, oferecendo uma interface adaptada para dispositivos móveis e navegadores web.

> [!IMPORTANT]
> **Reutilização do Backend**
>
> O backend utilizado nesta versão é o mesmo da versão anterior em Next.js. Não foram necessárias modificações em sua implementação, pois as rotas da API, as Cloud Functions e as regras de negócio permaneceram as mesmas. Dessa forma, a migração para React Native com Expo ocorreu exclusivamente no frontend.

## 🚀 Tecnologias

Esse projeto foi desenvolvido com as seguintes tecnologias:

- Expo (SDK 58)
- Expo Router
- React Native
- React
- JavaScript
- Zustand
- StyleSheet
- AsyncStorage
- Parse SDK
- Back4App (Parse Server / Cloud Code)
- MongoDB (gerenciado pelo Back4App)
- Expo Go
- VS Code
- API Console (Back4App)
- Git e GitHub

## 🛠️ Funcionalidades

- **Gestão de Inventário:** CRUD completo de veículos, permitindo cadastro, consulta, edição e exclusão, incluindo marca, modelo, ano, preço, tipo e status.

- **Busca e Filtros:** Pesquisa de veículos e filtragem de acordo com os status disponíveis no sistema.

- **Gestão de Reservas:** Reserva e cancelamento de reservas de veículos cadastrados no inventário.

- **Módulo de Vendas:** Fluxo estruturado para o registro de transações, histórico de negociações e relacionamento entre vendas e veículos.

- **Painel Administrativo:** Visualização rápida de indicadores de estoque, veículos disponíveis, reservados e vendidos.

- **Gestão de Usuários:** Cadastro de contas, login, logout, listagem de usuários e controle de acesso às rotas da aplicação.

- **Gerenciamento de Estado Global:** Controle da autenticação, dados, estados de carregamento e erros utilizando Zustand.

- **Navegação:** Organização das telas e rotas utilizando Expo Router, com navegação por abas e rotas dinâmicas.

- **Sobre e Equipe:** Tela de apresentação do projeto e páginas individuais dos integrantes da equipe.

- **Interface Otimizada:** Interface desenvolvida com componentes reutilizáveis e StyleSheet, proporcionando uma experiência adaptada para dispositivos móveis.

## 🧭 Fluxo do Sistema

```mermaid
flowchart LR

A[Login / Cadastro] --> B[Home]
B --> C[Cadastro de Veículo]
C --> D[Entrada no Inventário]
D --> E[Estoque Disponível]
E --> F[Negociação / Reserva]
F --> G[Venda Confirmada]
G --> H[Atualização de Status: Vendido]
H --> I[Atualização do Painel Administrativo]
I --> J[Histórico de Vendas e Indicadores]
```

## 🏗️ Arquitetura (C4 Model)

## Contexto do Sistema

```mermaid
flowchart LR

E[Empresário/Funcionário] --> N[Next - Aplicativo Mobile]

N --> DB[(Banco de Dados)]
N --> P[Processo de Registro]
N --> V[Visualização dos Dados]
N --> A[Autenticação de Usuários]
```

## Containers

```mermaid
flowchart LR

User[Usuário]

Frontend[Frontend React Native / Expo]
Router[Expo Router]
State[Zustand]
Backend[Cloud Code - Back4App]
DB[(MongoDB)]

User --> Frontend
Frontend --> Router
Frontend --> State
Frontend -- Parse SDK / Cloud Functions --> Backend
Backend --> DB
```

## Componentes

```mermaid
flowchart LR

APP[Aplicativo Expo]

Home[Home / Dashboard]
Auth[Autenticação]
Inventario[Gestão de Veículos]
Negociacoes[Registro de Vendas]
Usuarios[Gestão de Usuários]
Sobre[Sobre e Equipe]

State[Zustand]
API[Parse SDK / Cloud Functions]
DB[(MongoDB)]

APP --> Home
APP --> Auth
APP --> Inventario
APP --> Negociacoes
APP --> Usuarios
APP --> Sobre

Home --> State
Auth --> State
Inventario --> State
Negociacoes --> State
Usuarios --> State

State --> API
API --> DB
```

## 📱 Como Rodar o Projeto

### Pré-requisitos

- Node.js 22.13.0 ou superior
- npm
- Git
- Expo Go compatível com o SDK do projeto
- Conta no Back4App com o backend configurado

### Clonando o repositório

```bash
git clone https://github.com/C3NEXT/expo-frontend.git
cd expo-frontend
```

### Instalando as dependências

```bash
npm install
```

### Verificando as dependências

```bash
npx expo install --fix
npx expo-doctor
```

### Configurando o Back4App

Crie um arquivo `.env.local` na raiz do projeto, utilizando o arquivo `.env.example` como referência.

```env
EXPO_PUBLIC_PARSE_APP_ID=seu_app_id
EXPO_PUBLIC_PARSE_JS_KEY=sua_javascript_key
EXPO_PUBLIC_PARSE_SERVER_URL=https://parseapi.back4app.com
```

Preencha as variáveis com as informações da aplicação cadastrada no Back4App.

O backend deve possuir as Cloud Functions do projeto implantadas e configuradas corretamente.

### Executando o projeto

```bash
npx expo start --clear
```

Escaneie o QR Code gerado no terminal utilizando o Expo Go.

Caso ocorram problemas de conexão entre o computador e o dispositivo móvel, execute:

```bash
npx expo start --clear --tunnel
```

### Executando no navegador

```bash
npm run web
```

### Executando no Android

```bash
npm run android
```

### Executando no iOS

```bash
npm run ios
```

### Executando os testes

```bash
npm test
```
## 🔐 Credenciais de Acesso

Para facilitar a avaliação e a utilização do sistema, foi disponibilizada uma conta de demonstração, permitindo o acesso à aplicação sem a necessidade de realizar um novo cadastro.

| Credencial | Dados de acesso |
|---|---|
| **E-mail** | `usuario@gmail.com` |
| **Senha** | `123456` |

> [!NOTE]
> Esta conta foi disponibilizada exclusivamente para fins de demonstração, testes e avaliação acadêmica do projeto.
> 
## 📂 Estrutura do Projeto

```text
expo-frontend/
│
├── app/
│   ├── (auth)/
│   │   ├── _layout.jsx
│   │   ├── login.jsx
│   │   └── signup.jsx
│   │
│   ├── (app)/
│   │   ├── _layout.jsx
│   │   └── (tabs)/
│   │       ├── _layout.jsx
│   │       ├── index.jsx
│   │       ├── vendas.jsx
│   │       ├── usuarios.jsx
│   │       ├── veiculos/
│   │       │   ├── _layout.jsx
│   │       │   ├── index.jsx
│   │       │   ├── novo.jsx
│   │       │   └── [id]/
│   │       │       ├── index.jsx
│   │       │       ├── editar.jsx
│   │       │       └── vender.jsx
│   │       └── sobre/
│   │           ├── _layout.jsx
│   │           ├── index.jsx
│   │           └── equipe/
│   │               └── [id].jsx
│   │
│   ├── _layout.jsx
│   └── +not-found.jsx
│
├── assets/
│   ├── equipe/
│   └── images/
│
├── src/
│   ├── components/
│   ├── constants/
│   ├── services/
│   ├── stores/
│   └── utils/
│
├── tests/
├── .env.example
├── .gitignore
├── app.json
├── metro.config.js
├── package.json
├── package-lock.json
├── LICENSE
└── README.md
```

- **app/:** Rotas e telas da aplicação utilizando Expo Router.
- **assets/:** Imagens, identidade visual e fotos dos integrantes.
- **components/:** Componentes reutilizáveis da interface.
- **constants/:** Constantes, informações da equipe e configurações visuais.
- **services/:** Integração com o Back4App e serviços da API.
- **stores/:** Gerenciamento de estado global utilizando Zustand.
- **utils/:** Funções auxiliares, validações e formatações.
- **tests/:** Testes unitários da aplicação.

## 👨‍💻 Integrantes

<table>
<tr>
<td align="center">
<img src="assets/equipe/Emerson.png" width="120px;" alt="Foto do Emerson"/><br>
<a href="https://www.linkedin.com/in/emerson-willian-19984630b/" target="_blank">
<sub><b>Emerson Dias</b></sub><br>
<sub><b>RA:00000854559</b></sub>
</a>
</td>

<td align="center">
<img src="assets/equipe/Clara.png" width="120px;" alt="Foto da Clara"/><br>
<a href="https://www.linkedin.com/in/maria-clara-de-oliveira-barbosa-07457b364/" target="_blank">
<sub><b>Maria Clara</b></sub><br>
<sub><b>RA:00000855589</b></sub>
</a>
</td>

<td align="center">
<img src="assets/equipe/Marcela.png" width="120px;" alt="Foto da Marcela"/><br>
<a href="https://www.linkedin.com/in/marcela-cristine-cantalice-santos-994309410/" target="_blank">
<sub><b>Marcela Cantalice</b></sub><br>
<sub><b>RA:00000853203</b></sub>
</a>
</td>

<td align="center">
<img src="assets/equipe/Marcos.png" width="120px;" alt="Foto do Marcos"/><br>
<a href="https://www.linkedin.com/in/marcos-dalyson-9457373b3/" target="_blank">
<sub><b>Marcos Dalyson</b></sub><br>
<sub><b>RA:00000854567</b></sub>
</a>
</td>

<td align="center">
<img src="assets/equipe/Mateus.png" width="120px;" alt="Foto do Mateus"/><br>
<a href="https://www.linkedin.com/in/mateus-oliveira-172492213" target="_blank">
<sub><b>Mateus Oliveira</b></sub><br>
<sub><b>RA:00000855658</b></sub>
</a>
</td>
</tr>
</table>

## 📝 Licença

Esse projeto está sob a licença MIT.
