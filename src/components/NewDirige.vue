<template>
    <Header></Header>
    <v-container>
        <!-- Titre --> 
         <v-card class="pa-4 mb-4">
           <h2>gestione Anagrafica Dirigenti</h2>
         </v-card>
         <v-form ref="form" v-model="isFormValid">
             <!-- Section Identificativi Dirigenti -->
             <v-card class="pa-4 mb-4">
                 <h3>Identificativi Dirigenti</h3>
                 <v-row>
                     <v-col cols="12" sm="4">
                         <v-text-field label="Id Dirigente" v-model="formData.idDirige"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="4">
                            <v-text-field label="Codice Hub" v-model="formData.codiceHub"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="4">
                            <v-text-field label="Data FMT" type="date" v-model="formData.DataFMT"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="4">
                            <v-text-field label="Codice FSD" v-model="formData.codiceFSD"></v-text-field>
                        </v-col>
                    </v-row>
                </v-card>
                
                <!-- Section Dati Dirigenti -->
                <v-card class="pa-4 mb-4">
                    <h3>Dati Identificativi</h3>
                    <v-row>
                        <v-col cols="12" sm="6">
                            <v-text-field 
                            label="Cognome"
                            v-model="formData.Cognome"
                            required 
                            :rules="[v => !!v || 'Inserire il Cognome ']" ></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                            <v-text-field 
                            label="Nome" 
                            v-model="formData.Nome" 
                            required 
                            :rules="[v => !!v || 'Inserire il Nome ']"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                            <v-text-field 
                            label="Codice Fiscale"
                            v-model="formData.CodiceFisc"
                            required 
                            :rules="[v => !!v || 'Inserire il Codice Fiscale ']"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                            <v-text-field 
                            label="Data di Nascita" 
                            v-model="formData.dataNasc" 
                            type="date" 
                            required 
                            :rules="[v => !!v || 'Inserire la Data di Nascita ']"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                            <v-text-field 
                            label="Localita di Nascita" 
                            v-model="formData.localitaNasc" 
                            required
                            :rules="[v => !!v || 'Inserire localita di Nascita ']"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                            <v-text-field 
                            label="Provincia di Nascita"
                            v-model="formData.ProviNasc" 
                            required
                            :rules="[v => !!v || 'Inserire provincia di Nascita ']"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                            <v-text-field 
                            label="Stato di Nascita" 
                            v-model="formData.StatoNasc" 
                            required
                            :rules="[v => !!v || 'Inserire Stato di nascita']"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6">
                            <v-select
                            label="Flag recapito" 
                            v-model="formData.FlagRec"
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
import { useRoute } from 'vue-router'

const router = useRouter()
const route  = useRoute()
const errorMessage = ref<string>('');
const isFormValid  = ref<boolean>(false);
const form = ref();
const alertType    = ref<'success' | 'error' | 'warning'>('error')

const formData = reactive ({
  idDirige: '',
  codiceHub:'',
  DataFMT:null,
  codiceFSD:'',
  Cognome:'',
  Nome:'',
  CodiceFisc:'',
  dataNasc:null,
  localitaNasc:'',
  ProviNasc:'',
  StatoNasc:'',
  FlagRec:''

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
      const response = await axios.post('http://localhost:5000/api/newDir', {
        Data_Fmt: formData.DataFMT,
        Codice_FSD : formData.codiceFSD,
        Id_Hub: formData.codiceHub,
        Cognome: formData.Cognome,
        Nome: formData.Nome,
        Codice_fisc: formData.CodiceFisc,
        Data_Nascita : formData.dataNasc,
        Id_Dirige: formData.idDirige,
        Local_Nasc: formData.localitaNasc,
        Prov_Nasc: formData.ProviNasc,
        Stato_Nasc: formData.StatoNasc,
        Flag_Rec: formData.FlagRec,
        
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
  router.push({path: '/Dirigenti', query:{title: 'Dirigenti'}})
}
</script>