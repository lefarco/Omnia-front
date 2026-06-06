import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/pages/index.vue'
import RegistraUtente from '@/components/registraUtente.vue'
import RecupPassword from '@/components/recupPassword.vue'
import Home from '@/components/Home.vue'
import Aziende from '@/components/Aziende.vue'
import dirigenti from '@/components/dirigenti.vue'
import NewAziend from '@/components/NewAziend.vue'
import NewDirige from '@/components/NewDirige.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/register', name: 'register', component: RegistraUtente },
  { path: '/resetPswrd', name: 'resetPswrd', component: RecupPassword },
  { path: '/home', name: 'Home', component: Home },
  { path: '/aziende', name: 'Aziende', component: Aziende },
  { path: '/dirigenti', name: 'Dirigenti', component: dirigenti },
  { path: '/NewAzienda', name: 'NewAzie', component: NewAziend },
  { path: '/NewDirigente', name: 'NewDiri', component: NewDirige }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
