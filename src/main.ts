/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

//Header
import Header from '@/components/Header.vue'

// Composables
import { createApp } from 'vue'

//route
import router from './router'

// Styles
import 'unfonts.css'

const app = createApp(App)

app.component('Header', Header)

registerPlugins(app)

app.mount('#app')
