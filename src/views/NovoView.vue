<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useLivrosStore } from '../stores/livrosStore'

const store = useLivrosStore()
const router = useRouter()

const titulo = ref('')
const autor = ref('')
const genero = ref('Romance')
const emprestado = ref(false)
const erroValidacao = ref('')

function salvarLivro() {
  if (!titulo.value.trim()) {
    erroValidacao.value = 'O campo título é obrigatório.'
    return
  }

  store.adicionar({
    titulo: titulo.value.trim(),
    autor: autor.value.trim() || 'Autor não informado',
    genero: genero.value,
    emprestado: emprestado.value
  })

  router.push('/')
}
</script>

<template>
  <section>
    <h1>Cadastrar Novo Livro</h1>

    <form @submit.prevent="salvarLivro" class="formulario">
      <div class="campo">
        <label for="titulo">Título *</label>
        <input id="titulo" type="text" v-model="titulo" placeholder="Ex.: Memórias Póstumas de Brás Cubas" />
      </div>

      <div class="campo">
        <label for="autor">Autor</label>
        <input id="autor" type="text" v-model="autor" placeholder="Ex.: Machado de Assis" />
      </div>

      <div class="campo">
        <label for="genero">Gênero</label>
        <select id="genero" v-model="genero">
          <option value="Romance">Romance</option>
          <option value="Fantasia">Fantasia</option>
          <option value="Ficção Científica">Ficção Científica</option>
          <option value="Tecnologia">Tecnologia</option>
        </select>
      </div>

      <div class="campo-check">
        <input id="emprestado" type="checkbox" v-model="emprestado" />
        <label for="emprestado">Emprestado</label>
      </div>

      <p v-if="erroValidacao" class="erro">{{ erroValidacao }}</p>

      <button type="submit">Salvar Livro</button>
    </form>
  </section>
</template>

<style scoped>
.formulario {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 420px;
}
.campo {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
.campo-check {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
input[type="text"], select {
  padding: 0.55rem;
  font-size: 1rem;
  border: 1px solid #9ca3af;
  border-radius: 6px;
}
.erro {
  color: #dc2626;
  font-weight: 600;
}
button {
  padding: 0.65rem;
  background: #15803d;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
}
</style>