# SindXP — Frontend

Interface web do sistema **SindXP (Sind Experience)**, plataforma de gerenciamento de eventos integrada com API Laravel.

---

## Tecnologias

- **Vue 3** (Composition API + `<script setup>`)
- **Vite** — build tool e dev server
- **Tailwind CSS** — estilização
- **Pinia** — gerenciamento de estado
- **Vue Router 4** — roteamento SPA
- **Axios** — requisições HTTP

---

## Telas implementadas

| Rota | Tela | Descrição |
|---|---|---|
| `/login` | Login | Autenticação com e-mail e senha, suporte a "lembrar de mim" |
| `/eventos` | Listagem de Eventos | Cards com todos os eventos, status e datas de inscrição |
| `/eventos/cadastro` | Cadastro de Evento | Formulário completo para criação de novo evento |
| `/eventos/:id/editar` | Edição de Evento | Mesmo formulário com dados pré-preenchidos para edição |

### Design
- Fundo escuro `#09090f`
- Amarelo neon `#CCFF00` como cor de destaque
- Cards com borda roxo-escuro `#2a2a4a`
- Layout com sidebar recolhível e topbar com dados do usuário logado

---

## Integração com a API

A API Laravel deve estar rodando em `http://127.0.0.1:8001`.

Endpoints utilizados:

| Método | Rota | Descrição |
|---|---|---|
| `POST` | `/api/login` | Autenticação — retorna token JWT |
| `POST` | `/api/logout` | Encerrar sessão |
| `GET` | `/api/events` | Listar eventos |
| `POST` | `/api/events` | Criar evento |
| `GET` | `/api/events/:id` | Detalhes do evento |
| `PUT` | `/api/events/:id` | Atualizar evento |
| `DELETE` | `/api/events/:id` | Remover evento |

O token JWT é salvo no `localStorage` (com "lembrar de mim") ou `sessionStorage` (sem "lembrar de mim") e enviado automaticamente em todas as requisições via header `Authorization: Bearer`.

---

## Como rodar

### Pré-requisitos
- Node.js 18+
- API Laravel rodando (ver repositório da API)

### Instalação

```bash
npm install
```

### Variáveis de ambiente

Crie um arquivo `.env` na raiz:

```env
VITE_API_URL=http://127.0.0.1:8001/api
```

### Desenvolvimento

```bash
npm run dev
```

Acesse em `http://localhost:5174`

### Build para produção

```bash
npm run build
```

---

## Credenciais de teste

```
E-mail:  test@example.com
Senha:   password
```

---

## Estrutura do projeto

```
src/
├── components/
│   ├── AppSidebar.vue     # Sidebar com navegação
│   ├── AppTopBar.vue      # Topbar com usuário logado
│   ├── EventCard.vue      # Card de evento na listagem
│   ├── StatusBadge.vue    # Badge de status do evento
│   └── SindXPLogo.vue     # Logo animado
├── views/
│   ├── LoginView.vue      # Tela de login
│   ├── EventsView.vue     # Listagem de eventos
│   └── EventCreateView.vue # Cadastro e edição de eventos
├── stores/
│   └── auth.js            # Estado de autenticação (Pinia)
├── services/
│   └── api.js             # Configuração do Axios e serviços
└── router/
    └── index.js           # Rotas e guards de autenticação
```
