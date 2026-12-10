<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLivrosStore } from '../stores/livrosStore'
import CardItem from '../components/CardItem.vue'

const store = useLivrosStore()
const generoSelecionado = ref('Todos')

onMounted(() => {
  store.carregarLivros()
})

const livrosFiltrados = computed(() => {
  if (generoSelecionado.value === 'Todos') {
    return store.livros
  }
  return store.livros.filter(livro => livro.genero === generoSelecionado.value)
})
</script>

<template>
  <section>
    <h1>Acervo da Biblioteca</h1>

    <div class="filtro">
      <label for="filtro-genero">Filtrar por gênero:</label>
      <select id="filtro-genero" v-model="generoSelecionado">
        <option value="Todos">Todos</option>
        <option value="Romance">Romance</option>
        <option value="Fantasia">Fantasia</option>
        <option value="Ficção Científica">Ficção Científica</option>
        <option value="Tecnologia">Tecnologia</option>
      </select>
    </div>

    <p v-if="store.carregando">Carregando...</p>
    <p v-else-if="store.erro" class="erro">{{ store.erro }}</p>

    <template v-else>
      <p class="contador">
        Mostrando {{ livrosFiltrados.length }} de {{ store.livros.length }} itens
      </p>

      <div class="grid-livros">
        <CardItem
          v-for="livro in livrosFiltrados"
          :key="livro.id"
          :item="livro"
          @alternar="store.alternar"
        />
      </div>
    </template>
  </section>
</template>

<style scoped>
.filtro {
  margin: 1rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  max-width: 320px;
}
select {
  padding: 0.5rem;
  font-size: 1rem;
  border-radius: 6px;
  border: 1px solid #9ca3af;
}
.contador {
  margin-bottom: 1rem;
  font-weight: 600;
}
.erro {
  color: #dc2626;
  font-weight: 600;
}
.grid-livros {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 768px) {
  .grid-livros {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>