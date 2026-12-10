import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useLivrosStore = defineStore('livros', () => {
  const livros = ref([])
  const carregando = ref(false)
  const erro = ref(null)

  async function carregarLivros() {
    if (livros.value.length > 0) return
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
  }

  function adicionar(novoLivro) {
    const proximoId = livros.value.length > 0
      ? Math.max(...livros.value.map(l => l.id)) + 1
      : 1
    livros.value.push({ id: proximoId, ...novoLivro })
  }

  function alternar(id) {
    const livro = livros.value.find(l => l.id === id)
    if (livro) {
      livro.emprestado = !livro.emprestado
    }
  }

  return { livros, carregando, erro, carregarLivros, adicionar, alternar }
})

/** @type {import('vue').Ref<Array<{id: number, titulo: string, autor: string, genero: string, emprestado: boolean}>>} */
const livros = ref([])