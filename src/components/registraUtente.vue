<template>
 <v-container>
    
   <v-form @submit.prevent="register" ref="form" v-model="isFormValid">
    <v-text-field
      label="Nom Complet"
      required
      :rules="[v => !!v || 'Inserez votre nom complet']"
      v-model="nomComplet"
    ></v-text-field>

    <!-- :rules c'est une prop de Vuetify qui verifie si le champ est vide ou pas -->
    <v-text-field
      label="Phone Number"
      required
      :rules="[v => !!v || 'Inserez votre numero de telphone']"
      v-model="telephone"
    ></v-text-field>

    <v-text-field
      label="E-mail"
      required
      :rules="[v => !!v || 'veuillez saisir votre E-mail']"
      v-model="email"
    ></v-text-field>

    <v-text-field
      label="Mots de Passe"
      required
      v-model="password"
      :type="showPassword ? 'text' : 'password'"
      :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
      @click:append="showPassword = !showPassword"
      :rules="passwordRules"
    ></v-text-field>

    <v-text-field
      label="Verifier Mots de Passe"
      required
      :rules="[v => !!v || 'inserez a nouveau le mots de passe']"
      v-model="password2"
      type="password"
    ></v-text-field>

    <v-select
      label="Genre"
      v-model="genre"
      :items="['M', 'F']"
    ></v-select>
    <v-alert v-if="errorMessage" :type="alertType" class="mb-4" dismissible>
       {{ errorMessage }}
    </v-alert>

    <v-btn
      class="me-4"
      type="submit"
    >
      submit
    </v-btn>

  </v-form>
   </v-container>
   <v-container>
    <router-link to="/">Retourner a la page de Login</router-link>
   </v-container>
</template>
<script lang="ts" setup>
 
 import { ref } from 'vue';
 import { useRouter } from 'vue-router';
 import axios from 'axios'

 const form = ref();
 const isFormValid = ref<boolean>(false);
 const email = ref<string>('');
 const password = ref<string>('');
 const password2 = ref<string>('');
 const telephone = ref<number | null>(null);
 const genre = ref<string>('');
 const nomComplet = ref<string>(''); 
 const errorMessage = ref<string>('');
 const alertType = ref<'success' | 'error' | 'warning'>('error')
 const showPassword = ref(false);

 const passwordRules = [
  (v: string) => !!v || 'inserer le mot de passe',
  (v: string) => v.length >= 8 || 'Minimum 8 caractères',
  (v: string) => /[A-Z]/.test(v) || 'Au moins une majuscule',
  (v: string) => /[a-z]/.test(v) || 'Au moins une minuscule',
  (v: string) => /[0-9]/.test(v) || 'Au moins un chiffre',
  (v: string) => /[\w_]/.test(v) || 'Au moins un caractère spécial'
 ]
 const router = useRouter();

  const register = async() => {

    errorMessage.value = '';
    
    //avant d'envoyer le formulaire verifions s'il est valide
    const validation = await form.value?.validate()
    if(!validation.valid){
     alertType.value = "warning";
     errorMessage.value = "veuillez remplir tout les champs!";
     return;
       }
    // verifions la validité du most de passe
    //si c'est pas le cas la fonction s'arrete ici
    if (password.value !== password2.value) {
      errorMessage.value = 'Les mots de passe sont différents. Veuillez vérifier votre saisie.'
       return;
    }
  
    try {
      const response = await axios.post('http://localhost:5000/api/register', {
        email: email.value,
        telephone : telephone.value,
        password: password.value,
        gender: genre.value,
        name: nomComplet.value
        
      })

      if (response.status === 201) {
          alertType.value = 'success';
          errorMessage.value = response.data.message
      } 
    } catch (error: any) {
      
    const status = error.response?.status;
    const message = error.response?.data?.message || 'Erreur inconnue.';

       if (status === 400) {
         alertType.value = 'warning';
      } else {
         alertType.value = 'error';
      }
      errorMessage.value = message;
    }
  }

</script>
   
