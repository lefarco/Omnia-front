<template>
  <v-container>
    <v-form @submit.prevent="ResetPswrd" ref="form" v-model="isFormValid">
      <v-text-field
        label="Nom Complet"
        required
        :rules="[(v) => !!v || 'Inserez votre nom complet']"
        v-model="nomComplet"
      ></v-text-field>

      <v-text-field
        label="Numero de téléphone"
        required
        :rules="[(v) => !!v || 'Inserez votre numero de telphone']"
        v-model="telephone"
      ></v-text-field>

      <v-text-field
        label="Mot de passe"
        required
        :rules="passwordRules"
        v-model="password"
      ></v-text-field>

      <v-text-field
        label="Mot de passe"
        required
        :rules="passwordRules"
        v-model="password2"
      ></v-text-field>

      <v-text-field
        label="E-mail"
        required
        :rules="[(v) => !!v || 'inserez E-mail']"
        v-model="email"
      ></v-text-field>

      <v-alert v-if="errorMessage" :type="alertType" class="mb-4" dismissible>
        {{ errorMessage }}
      </v-alert>

      <v-btn class="me-4" type="submit"> submit </v-btn>
    </v-form>
  </v-container>
  
  <v-container>
    <router-link to="/">Retourner a la page de Login</router-link>
   </v-container>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import axios from "axios";

const form = ref();
const isFormValid = ref<boolean>(false);
const email = ref<string>("");
const nomComplet = ref<string>("");
const password = ref<string>("");
const password2 = ref<string>("");
const telephone = ref<number | null>(null);
const errorMessage = ref<string>("");
const alertType = ref<"success" | "error" | "warning">("error");

const passwordRules = [
  (v: string) => !!v || "inserer le mot de passe",
  (v: string) => v.length >= 8 || "Minimum 8 caractères",
  (v: string) => /[A-Z]/.test(v) || "Au moins une majuscule",
  (v: string) => /[a-z]/.test(v) || "Au moins une minuscule",
  (v: string) => /[0-9]/.test(v) || "Au moins un chiffre",
  (v: string) => /[\w_]/.test(v) || "Au moins un caractère spécial",
];

const ResetPswrd = async () => {
  //validation du formulaire avant envois
  const validation = await form.value?.validate();
  if (!validation.valid) {
    alertType.value = "warning";
    errorMessage.value = "veuillez remplir tout les champs!";
    return;
  }

  //verifions la validité du mots de passe
  if (password.value !== password2.value) {
    errorMessage.value =
      "Les mots de passe sont differents. veillez vérifier votre saisie";
  }

  try {

      const response = await axios.post("http://localhost:5000/api/restPswrd", {
        email: email.value,
        telephone : telephone.value,
        password: password.value,
        name: nomComplet.value
      });

      if (response.status === 200) {
        alertType.value = "success";
        errorMessage.value = response.data.message;
      }
    
  } catch (error: any) {
    const status = error.response?.status;
    const message = error.response?.data?.message || "Erreur inconnue.";
    

    if (status === 400) {
      alertType.value = "warning";
    } else {
      alertType.value = "error";
    }
    errorMessage.value = message;
  }
};
</script>
