<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useLivrosStore } from '../stores/livrosStore'

const route = useRoute()
const store = useLivrosStore()

onMounted(() => {
  store.carregarLivros()
})

const livroEncontrado = computed(() => {
  const idParam = Number(route.params.id)
  return store.livros.find(l => l.id === idParam)
})
</script>

<template>
  <section>
    <p v-if="store.carregando">Carregando...</p>

    <div v-else-if="livroEncontrado" class="detalhe">
      <h1>{{ livroEncontrado.titulo }}</h1>
      <p><strong>ID:</strong> {{ livroEncontrado.id }}</p>
      <p><strong>Autor:</strong> {{ livroEncontrado.autor }}</p>
      <p><strong>Gênero:</strong> {{ livroEncontrado.genero }}</p>
      <p><strong>Emprestado:</strong> {{ livroEncontrado.emprestado ? 'Sim' : 'Não' }}</p>
      <RouterLink to="/" class="voltar">Voltar para o acervo</RouterLink>
    </div>

    <div v-else class="detalhe">
      <h1>Item não encontrado</h1>
      <RouterLink to="/" class="voltar">Voltar para o acervo</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.detalhe {
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 1.25rem;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.voltar {
  margin-top: 0.75rem;
  color: #1d4ed8;
  font-weight: 600;
}
</style>