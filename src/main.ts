import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
    { path: '/decks', name: 'decks', component: () => import('./views/DecksView.vue') },
    { path: '/records', name: 'records', component: () => import('./views/RecordsView.vue') },
    { path: '/profile', name: 'profile', component: () => import('./views/ProfileView.vue') },
  ]
})

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')