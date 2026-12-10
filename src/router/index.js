import { createRouter, createWebHistory } from 'vue-router'
import ListaView from '../views/ListaView.vue'
import NovoView from '../views/NovoView.vue'
import DetalheView from '../views/DetalheView.vue'
import MuralAdocao from '../views/MuralAdocao.vue'
import NaoEncontradoView from '../views/naoEncontradoView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: ListaView },
    { path: '/novo', component: NovoView },
    { path: '/item/:id', component: DetalheView },
    { path: '/parte3', component: MuralAdocao },
    { path: '/:pathMatch(.*)*', component: NaoEncontradoView }
  ]
})

export default router