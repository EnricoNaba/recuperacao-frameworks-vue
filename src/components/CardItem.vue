<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['alternar'])
</script>

<template>
  <article class="card">
    <h3>{{ item.titulo }}</h3>
    <p><strong>Autor:</strong> {{ item.autor }}</p>
    <p><strong>Gênero:</strong> {{ item.genero }}</p>
    <p>
      <strong>Emprestado:</strong>
      <span :class="item.emprestado ? 'status-sim' : 'status-nao'">
        {{ item.emprestado ? 'Sim' : 'Não' }}
      </span>
    </p>

    <div class="acoes">
      <button type="button" @click="emit('alternar', item.id)">
        {{ item.emprestado ? 'Marcar como Devolvido' : 'Marcar como Emprestado' }}
      </button>
      <RouterLink :to="`/item/${item.id}`" class="btn-detalhes">
        Detalhes
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
h3 {
  font-size: 1.15rem;
  color: #111827;
}
.status-sim {
  color: #b91c1c;
  font-weight: 600;
}
.status-nao {
  color: #15803d;
  font-weight: 600;
}
.acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.5rem;
}
button, .btn-detalhes {
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: none;
  text-align: center;
}
button {
  background: #1d4ed8;
  color: #ffffff;
  border: none;
}
.btn-detalhes {
  background: #e5e7eb;
  color: #1f2937;
}
</style>