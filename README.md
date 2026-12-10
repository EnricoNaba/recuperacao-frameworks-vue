# Atividade de Recuperação — Frameworks Front-End (Vue.js)



## Como rodar o projeto localmente

1. Instale as dependências:
   ```bash
   npm install


   Inicie o servidor de desenvolvimento:
   npm run dev


 # Acervo da Biblioteca — Atividade de Recuperação (Vue.js)

Aplicação SPA desenvolvida em **Vue 3** como atividade de recuperação da disciplina **Frameworks Front-End**, ministrada pelo Prof. Wesley Fioreze na **Faculdade de Tecnologia SENAI Félix Guisard**.

---

## Identificação e Links

- **Nome:** Enrico Augusto Pereira Naba
- **RA:** [26179842]
- **Tema:** Livros da biblioteca
- **Repositório GitHub:** [Cole aqui o link do repositório público]
- **Site na Vercel:** [Cole aqui o link da aplicação publicada]

*(Atualize os links acima caso tenha utilizado outro nome de repositório ou domínio na Vercel.)*

---

## Tecnologias Utilizadas

- **Vue 3** (`<script setup>`, `ref`, `computed`, `onMounted`, `defineProps`, `defineEmits`)
- **Vite** (bundler e servidor de desenvolvimento)
- **Vue Router 4** (navegação SPA com rotas dinâmicas e fallback 404)
- **Pinia** (gerenciamento de estado centralizado e consumo de dados via `fetch`)
- **CSS3 Mobile-First** (layout responsivo em Grid a partir de `768px` e sem rolagem horizontal em `360px`)

---

## Funcionalidades e Rotas

| Rota | Descrição |
| :--- | :--- |
| `/` | Listagem do acervo carregado de `public/dados.json`, filtro por gênero via `computed`, contador de exibição e alternância de status (`emprestado`: Sim/Não). |
| `/novo` | Formulário de cadastro de novos livros com validação de título obrigatório. |
| `/item/:id` | Exibição detalhada de um livro específico pelo seu `id` (exibe `"Item não encontrado"` caso o ID não exista). |
| `/parte3` | Componente `MuralAdocao.vue` corrigido conforme os requisitos da Parte 3 da atividade. |
| `/*` (404) | Página de erro amigável para rotas inexistentes. |

---

## Estrutura do Projeto

```text
biblioteca-vue/
├── public/
│   ├── dados.json          # Base inicial com 6 livros da biblioteca
│   └── animais.json        # Base de dados utilizada na rota /parte3
├── src/
│   ├── components/
│   │   └── CardItem.vue    # Card reutilizável com props tipadas e emissão de evento
│   ├── router/
│   │   └── index.js        # Configuração das rotas da aplicação
│   ├── stores/
│   │   └── livrosStore.js  # Store Pinia (fetch, adicionar e alternar empréstimo)
│   ├── views/
│   │   ├── ListaView.vue
│   │   ├── NovoView.vue
│   │   ├── DetalheView.vue
│   │   ├── MuralAdocao.vue
│   │   └── NaoEncontradoView.vue
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── README.md
├── RESPOSTAS.md            # Respostas teóricas (Parte 1), bugs corrigidos (Parte 3) e declaração de IA
└── vercel.json             # Configuração de rewrite para acesso direto às rotas na Vercel


Como Rodar o Projeto Localmente
Clone o repositório:

Bash
git clone [https://github.com/EnricoNaba/recuperacao-frameworks-vue.git](https://github.com/EnricoNaba/recuperacao-frameworks-vue.git)
cd recuperacao-frameworks-vue
Instale as dependências:

Bash
npm install
Inicie o servidor de desenvolvimento:

Bash
npm run dev
Acesse no navegador o endereço exibido no terminal (geralmente http://localhost:5173).