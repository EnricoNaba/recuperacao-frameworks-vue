# Atividade de Recuperação — Frameworks Front-End (Vue.js)

- **Nome:** Enrico Augusto Pereira Naba
- **RA:** [26179842]
- **Tema:** Livros da biblioteca
- **Repositório GitHub:** [Cole aqui o link do repositório público]
- **Site na Vercel:** [Cole aqui o link da aplicação publicada]

## Como rodar o projeto localmente

1. Instale as dependências:
   ```bash
   npm install


   Inicie o servidor de desenvolvimento:
   npm run dev


   #### `RESPOSTAS.md` (já alinhado 100% com os arquivos acima)
```markdown
# Respostas — Atividade de Recuperação (Vue.js)

---

## Parte 1 — Teórica

### Questão 1 — computed
**Explicação:**  
Uma propriedade `computed` calcula um valor derivado de outras fontes reativas e armazena o resultado em cache, atualizando-o automaticamente apenas quando suas dependências sofrem alteração. No filtro por gênero, ela é superior a manter uma `ref` separada atualizada manualmente porque elimina duplicação de estado, evita que a lista fique dessincronizada ao adicionar novos livros na store e dispensa observadores (`watch`) ou funções manuais em cada evento de mudança.

**No meu projeto (`src/views/ListaView.vue`):**
```javascript
const livrosFiltrados = computed(() => {
  if (generoSelecionado.value === 'Todos') {
    return store.livros
  }
  return store.livros.filter(livro => livro.genero === generoSelecionado.value)
})


Esse trecho observa reativamente generoSelecionado e store.livros, recalculando automaticamente a lista exibida sempre que o usuário altera o <select> ou cadastra um novo livro.



### Questão 2 — props e eventos
Explicação:

A regra "props descem, eventos sobem" define o fluxo unidirecional de dados no Vue: o componente pai envia dados ao filho por meio de props, e o filho notifica ações do usuário ao pai emitindo eventos. O CardItem não deve alterar diretamente a prop item porque o dado pertence ao estado central da store gerenciado pelo pai; modificá-lo no filho quebraria a previsibilidade do fluxo de dados e geraria avisos de mutação indevida no Vue.

No meu projeto (src/components/CardItem.vue e src/views/ListaView.vue):

<!-- src/components/CardItem.vue -->
<script setup>
defineProps({
  item: { type: Object, required: true }
})
const emit = defineEmits(['alternar'])
</script>
<template>
  <button type="button" @click="emit('alternar', item.id)">
    {{ item.emprestado ? 'Marcar como Devolvido' : 'Marcar como Emprestado' }}
  </button>
</template>

<!-- src/views/ListaView.vue -->
<CardItem :item="livro" :key="livro.id" @alternar="store.alternar" v-for="livro in livrosFiltrados"/>


O CardItem recebe o livro pelo defineProps e dispara emit('alternar', item.id) no clique do botão, enquanto o pai (ListaView.vue) escuta @alternar e executa store.alternar.



### Questão 3 — Pinia
Explicação:

Guardar a lista em uma store Pinia resolve o compartilhamento de dados entre páginas diferentes sem precisar repassar props por vários componentes e evita que os livros cadastrados se percam ao navegar entre rotas. A store é utilizada em ListaView.vue (listagem, filtro e alternância de empréstimo), NovoView.vue (cadastro de livros) e DetalheView.vue (consulta de um livro pelo ID). Um dado em que uma ref local é suficiente é generoSelecionado em ListaView.vue, pois o filtro selecionado pertence apenas àquela tela.

No meu projeto (src/stores/livrosStore.js):


export const useLivrosStore = defineStore('livros', () => {
  const livros = ref([])
  // ...
  function adicionar(novoLivro) {
    const proximoId = livros.value.length > 0
      ? Math.max(...livros.value.map(l => l.id)) + 1
      : 1
    livros.value.push({ id: proximoId, ...novoLivro })
  }
  return { livros, carregando, erro, carregarLivros, adicionar, alternar }
})


A store centraliza o array livros e as ações de leitura e escrita, fazendo com que um livro salvo em /novo apareça imediatamente na rota /.



###Questão 4 — rotas e publicação
Explicação:

Ao abrir /item/2, o Vue Router carrega DetalheView.vue, lê route.params.id (2), localiza o livro correspondente na store e mostra seus detalhes; em /item/999, a busca retorna undefined e exibe "Item não encontrado"; em /abc, a rota coringa /:pathMatch(.*)* redireciona para NaoEncontradoView.vue (404). O vercel.json é necessário porque, ao digitar /item/2 direto no navegador, o servidor da Vercel procuraria um arquivo estático nessa pasta e retornaria 404; o rewrite redireciona todas as rotas para /index.html para que o Vue Router assuma o roteamento no navegador.

No meu projeto (src/views/DetalheView.vue e vercel.json):


// src/views/DetalheView.vue
const livroEncontrado = computed(() => {
  const idParam = Number(route.params.id)
  return store.livros.find(l => l.id === idParam)
})



// vercel.json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}



O computed converte o parâmetro :id da URL para número e busca o item na store, enquanto o vercel.json garante o carregamento da aplicação em acessos diretos.



### Questão 5 — fetch e estados da tela
Explicação:

O await suspende a execução da função assíncrona até que a Promise retornada pelo fetch seja concluída e a resposta HTTP chegue. Se o await fosse removido de resposta.json(), a variável livros.value receberia uma Promise pendente em vez do array de livros, causando erro ao executar .filter() e v-for. O estado de carregamento é controlado pela ref carregando (exibindo "Carregando...") e eventuais falhas são capturadas no catch pela ref erro.

No meu projeto (src/stores/livrosStore.js):


carregando.value = true
erro.value = null
try {
  const resposta = await fetch('/dados.json')
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar o acervo da biblioteca.')
  }
  livros.value = await resposta.json()
} catch (e) {
  erro.value = e.message || 'Erro ao buscar os dados.'
} finally {
  carregando.value = false
}


O bloco try/catch/finally assegura que carregando volte a false ao final da requisição e preenche erro caso o arquivo falhe, permitindo que ListaView.vue exiba o feedback adequado ao usuário.




-----------------------------------------------------------------



Parte 3 — Código pronto (src/views/MuralAdocao.vue)
Linha 11 — Falta de await em resposta.json()

Observado: Os animais não são exibidos e o console acusa erro ao chamar .filter() sobre animais.value (TypeError: animais.value.filter is not a function).

Causa: resposta.json() retorna uma Promise; sem await, dados recebe a Promise em vez do array convertido.

Trecho corrigido:

JavaScript
const dados = await resposta.json()
Linha 18 — Operador de atribuição (=) em vez de comparação (===)

Observado: Selecionar uma espécie no <select> não filtra a lista e altera a espécie exibida de todos os animais para a opção escolhida.

Causa: a.especie = especie.value realiza uma atribuição dentro do .filter(), retornando uma string não vazia (truthy) para todos os elementos.

Trecho corrigido:

JavaScript
.filter(a => especie.value === 'Todas' || a.especie === especie.value)
Linha 22 — Acesso direto a animais.length sem .value

Observado: O contador exibe "Mostrando X de  animais" sem o número total.

Causa: animais foi criado com ref([]), portanto seu array fica armazenado em animais.value.

Trecho corrigido:

JavaScript
const total = computed(() => animais.value.length)
Linha 29 — Uso de :value="busca" em vez de v-model="busca"

Observado: Digitar no campo de busca por nome não filtra os resultados.

Causa: :value apenas envia o valor inicial para o <input>, sem atualizar a variável reativa busca quando o usuário digita.

Trecho corrigido:

HTML
<input id="busca" v-model="busca" />
Linha 42 — Uso de v-for e v-if no mesmo elemento (<li>)

Observado: O console exibe aviso de que animal não está definido durante a renderização (Property "animal" was accessed during render but is not defined) e o contador filtrados.length inclui animais indisponíveis.

Causa: No Vue 3, v-if tem precedência sobre v-for no mesmo elemento e é avaliado antes de a variável animal existir. Filtrar a.disponivel dentro do computed filtrados corrige a renderização e sincroniza o contador.

Trecho corrigido:

JavaScript
const filtrados = computed(() =>
  animais.value
    .filter(a => a.disponivel)
    .filter(a => especie.value === 'Todas' || a.especie === especie.value)
    .filter(a => a.nome.toLowerCase().includes(busca.value.toLowerCase()))
)
HTML
<li v-for="animal in filtrados" :key="animal.id">
  {{ animal.nome }} ({{ animal.especie }})
</li>










Declaração de Uso de IA
Utilizei o Gemini como ferramenta de apoio para estruturar o projeto Vue 3 (componentes, rotas e store Pinia) de acordo com o tema do meu RA, revisar a explicação dos conceitos teóricos e validar a correção dos problemas do componente da Parte 3.