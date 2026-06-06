<template>
    <Header></Header>
    <v-container>
        <!-- Titre --> 
         <v-card class="pa-4 mb-4">
           <h2>gestione Anagrafica Azienda</h2>
         </v-card>

        <v-form ref="form" v-model="isFormValid">
         <!-- Section Identificativi Azienda -->
          <v-card class="pa-4 mb-4">
             <h3>Identificativi Azienda</h3>
             <v-row>
                <v-col cols="12" sm="4">
                  <v-text-field label="Id Azienda " v-model="formData.idAzienda"></v-text-field>
                </v-col>
                <v-col cols="12" sm="4">
                  <v-text-field label="Codice Hub" v-model="formData.codiceHub"></v-text-field>
                </v-col>
                <v-col cols="12" sm="4">
                  <v-text-field label="Codice FMN" v-model="formData.codiceFMN"></v-text-field>
                </v-col>
             </v-row>
          </v-card>

          <!-- Section Dati identificativi -->
           <v-card class="pa-4 mb-4">
            <h3>Dati Identificativi</h3>
            <v-row>
              <v-col cols="12" sm="6">
                <v-text-field 
                 label="Ragione Sociale *" 
                 v-model="formData.RaggioneSociale"
                 :rules="[v => !!v || 'Inserire la Ragione Sociale ']">
                </v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field 
                label="Codice Fiscale *" 
                v-model="formData.CodiceFisc"
                :rules="[v => !!v || 'Inserire il Codice Fiscale ']"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field 
                label="Partita Iva *" 
                v-model="formData.PartitaIva"
                :rules="[v => !!v || 'Inserire Partita IVA ']"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field 
                label="Elenco Hub *" 
                v-model="formData.ElencoHub"
                :rules="[v => !!v || 'Inserire Elenco Hub ']"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field label="Sito Web" v-model="formData.SitoWeb"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-select 
                label="Flag Recapito" 
                v-model="formData.Flag"
                :items="['Yes', 'No']"></v-select>
              </v-col>
            </v-row>
           </v-card>

            <!-- Message d'erreur -->
                <v-alert v-if="errorMessage" :type="alertType" class="mb-4" dismissible>
                  {{ errorMessage }}
                </v-alert>

            <!-- Boutons -->
             <v-card-actions class="d-flex justify-space-between">
              <v-btn color="primary" @click="SaveData">Salva</v-btn>
              <v-btn color="primary" @click="precedent">Precedent</v-btn>
             </v-card-actions>
          </v-form>
    </v-container>
</template>
<script lang="ts" setup>
import { reactive, ref } from 'vue'
import axios from 'axios';
import { useRouter } from 'vue-router'

const errorMessage = ref<string>('');
const isFormValid  = ref<boolean>(false);
const form = ref();
const alertType    = ref<'success' | 'error' | 'warning'>('error')
const router = useRouter()

const formData = reactive ({
  idAzienda: '',
  codiceHub:'',
  codiceFMN:'',
  RaggioneSociale:'',
  CodiceFisc:'',
  PartitaIva:'',
  SitoWeb:'',
  Flag:'',
  ElencoHub:''
})

const SaveData = async() => {

    errorMessage.value = '';
    console.log(formData);
    
    
    //avant d'envoyer le formulaire verifions s'il est valide
    const validation = await form.value?.validate()
    if(!validation.valid){
     alertType.value = "warning";
     errorMessage.value = "veuillez remplir tout les champs!";
     return;
     }
  
    try {
      const response = await axios.post('http://localhost:5000/api/newAzie', {
        Codice_Hub: formData.codiceHub,
        Codice_FMN : formData.codiceFMN,
        Id_Aziend: formData.idAzienda,
        Ragione_soc: formData.RaggioneSociale,
        Codice_fisc: formData.CodiceFisc,
        Partita_Iva: formData.PartitaIva,
        Sito_Web: formData.SitoWeb,
        Flag_Rec: formData.Flag,
        Elenco_Hub: formData.ElencoHub
      })

      if (response.status === 201) {
          alertType.value = 'success';
          errorMessage.value = response.data.message
      } 
    } catch (error:any) {
      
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
  const precedent = () => {
  router.push({path: '/Aziende', query:{title: 'Aziende'}})
  }
</script>