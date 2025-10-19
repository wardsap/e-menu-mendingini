// src/main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router' // <-- Pastikan ini ada

// Import CSS global
import './style.css'

const app = createApp(App)

// Gunakan Pinia dan Router
app.use(createPinia())
app.use(router) // <-- Pastikan ini ada

app.mount('#app')