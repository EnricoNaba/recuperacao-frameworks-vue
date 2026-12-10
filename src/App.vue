<template>
  <header class="topo">
    <nav class="menu">
      <RouterLink to="/">Acervo</RouterLink>
      <RouterLink to="/novo">Novo Livro</RouterLink>
      <RouterLink to="/parte3">Parte 3</RouterLink>
    </nav>
  </header>

  <main class="container">
    <RouterView />
  </main>
</template>

<style scoped>
.topo {
  background: #1e293b;
  padding: 1rem;
}
.menu {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
.menu a {
  color: #f8fafc;
  text-decoration: none;
  font-weight: 600;
}
.menu a.router-link-active {
  text-decoration: underline;
}
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
}
</style>