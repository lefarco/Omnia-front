<template>
  <v-app>
    <v-app-bar
      class="px-3 bar-font"
      color="#26C6DA"
      height="200"
      style="background-image: url('/src/assets/img/barImg.jpeg'); background-size: cover; background-position: center;"
    >
      <div class="text-center">
        <h1>Bienvenu chez Omnia</h1>
        <h2>Veuillez vous connecter svp</h2>
      </div>
    </v-app-bar>

    <v-main>
      <v-container class="mt-10" style="max-width: 400px;">
        <v-form @submit.prevent="login" ref="form" v-model="isFormValid">
          <v-text-field
            label="Email"
            required
            :rules="[v => !!v || 'Email requis']"
            v-model="email"
          ></v-text-field>

          <v-text-field
            label="Password"
            required
            :rules="[v => !!v || 'Inserer le mot de passe']"
            type="password"
            v-model="password"
          ></v-text-field>

          <v-btn class="me-4" color="primary" type="submit">submit</v-btn>
        </v-form>
      </v-container>
      <v-container class="mt-4 text-center">
        <h3>Non hai l'utenza?</h3>
        <router-link to="/register">Registrati</router-link>
      </v-container>
      <v-container class="mt-4 text-center">
        <h3>Password dimeticata?</h3>
        <router-link to="/resetPswrd">recupera password</router-link>
      </v-container>
        <v-alert v-if="errorMessage" type="error" closable class="mt-4" dense >
           {{ errorMessage }}
        </v-alert>
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>

  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import axios from 'axios'
  
  const form = ref()
  const isFormValid = ref<boolean>(false)
  const email = ref<string>('')
  const password = ref<string>('')
  const errorMessage = ref<string>('')
  const loading = ref(false)
  const router = useRouter()

  const login = async () => {

     errorMessage.value = ''

     //verifions si el formulaire est valide
     const validation = await form.value.validate()
     if(!validation.valid) {
      return
    }

    try{
     const response = await axios.post('http://localhost:5000/api/login', {
      email: email.value,
      password: password.value
     })

     const token = response.data.token
     const userName = response.data.userName

     //stockage du Token
     localStorage.setItem('token', token)

     //stockage du nom 
     localStorage.setItem('user', JSON.stringify({ userName}))

     // Redirection vers une page protegé
     router.push('/home')
    } catch (error: any) {
      //console.log('full Erreur Axios :', error)
     errorMessage.value = error.response?.data?.message || 'erreur de connexion'
    }

  }
</script>

<style>
.bar-font {
  font-family: 'Orbitron', sans-serif;
}
</style>
