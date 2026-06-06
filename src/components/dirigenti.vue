<template>
  <Header></Header>
  <v-toolbar density="comfortable">
    <v-menu>
      <template #activator="{props}">
        <v-btn icon v-bind="props">
          <v-icon>mdi-menu</v-icon>
        </v-btn>
      </template>
      <v-list>
        <v-list-item>
          <v-list-item-title class="d-flex align-center justify-space-between">
            <v-btn @click="NewDiri">
              <v-icon>mdi-plus</v-icon>
              <span >Nouveau</span>
            </v-btn>
          </v-list-item-title>
        </v-list-item>
        <v-list-item >
          <v-list-item-title class="d-flex align-center justify-space-between">
            <v-btn @click="precedent"> 
              <v-icon>mdi-arrow-left</v-icon> 
              <span>Precedent</span>
            </v-btn>
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>

    <v-toolbar-title :title="TitlePage">{{ TitlePage }}</v-toolbar-title>

    <v-text-field
      density="compact"
      variant="solo"
      placeholder="Recherche"
      prepend-inner-icon="mdi-magnify"
      hide-details
      style="max-width: 2000px;"
      v-model="NomeComp"
      @keydown.enter="fetchData"
    />
    <v-spacer></v-spacer> <!-- Pousse la suite vers la droite -->

    <!-- Section droite (fin) -->
    <v-menu><!-- composant menu deroulant -->
      <template #activator="{ props }">
        <v-btn icon v-bind="props">
          <v-avatar size="32">
            <img src="https://randomuser.me/api/portraits/women/85.jpg" alt="Avatar" />
          </v-avatar>
        </v-btn>
      </template>
      <v-list>
        <v-list-item @click="logout">
          <v-list-item-title>Déconnexion</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-toolbar>
  <!-- Data Table -->
  <v-container>
    <v-data-table
      :headers="Headers"
      :items="items"
      item-value="id"
      class="elevation-1"    
    >
 <!-- Colonne Actions -->
    <template v-slot:[`item.opz`] ="{ item }">
     <v-select
     v-model="dropdownSelections[item._id]"
     :items="[
      {text: 'null', value: ''}, 
      {text: 'Selectioner', value: '1'}, 
      {text: 'Modifier', value: '2'}, 
      {text: 'Visualiser', value: '3'},
      {text: 'Effacer', value: '4'}
      ]"
      item-title="value"
      item-value="value"
     variant="underlined"
     density="compact"
     hide-details
     style="max-width: 80px;"
     >

     </v-select>
    </template>
    </v-data-table>
  </v-container>
</template>
<script setup lang="ts">
//pour naviguer entre les pages et passer les parametres
import { useRouter } from 'vue-router'

//pour lire les données recu comme URL, query ,string etc...
import { useRoute } from 'vue-router'

import { ref, onMounted, reactive } from 'vue'
import axios from 'axios'

const router = useRouter()
const route = useRoute()
const TitlePage = route.query.title
const items = ref([])
const dropdownSelections = reactive<{ [key: string]: string }>({})//stockage des choix par ligne
const NomeComp = ref<string>('')
const Tipo   = ref<string>('D')
const errorMessage = ref<string>("");
const alertType = ref<"success" | "error" | "warning">("error");

//entete tableau 
const Headers = [
  {title: 'Opzione', key: 'opz'},
  {title: 'Data FMT', key: 'Data_Fmt'},
  {title: 'Codice FSD', key: 'Codice_FSD'},
  {title: 'Id Hub', key: 'Id_Hub'},
  {title: 'Cognome', key: 'Cognome'},
  {title: 'Nome', key: 'Nome'},
  {title: 'Codice.Fisc', key: 'Codice_fisc'},
  {title: 'Data di Nascita', key: 'Data_Nascita'},
  {title: 'Id.Dirige', key: 'Id_Dirige'},
  {title: 'Localita Nascita', key: 'Local_Nasc'},
  {title: 'Provincia Nascita', key: 'Prov_Nasc'},
  {title: 'Stato Nascita', key: 'Stato_Nasc'},
  {title: 'Flag Recapito', key: 'Flag_Rec'}
]

// interface Aziende 
interface Dirigente {
  _id       : string
  Data_Fmt  : string
  Codice_FSD: number
  Id_Hub    : number
  Cognome   : string
  Nome      : string
  NomeComp  : string
  Codice_fisc : string
  Data_Nascita: Date
  Id_Dirige   : number
  Local_Nasc: string
  Prov_Nasc : string
  Stato_Nasc: string
  Flag_Rec  : string

}

//recuperation des données
const fetchData = async () => {
    
  try {
    const params: any = { Tipo: Tipo.value}
    if (NomeComp.value.trim() !=="") {
      params.NomeComp = NomeComp.value
   
    }

    const res = await axios.get("http://localhost:5000/api/ExpDati", { params})

    items.value = res.data

    Object.keys(dropdownSelections).forEach(k => delete dropdownSelections[k])
    res.data.forEach((row:any) => {
      dropdownSelections[row._id] = ''
    })
    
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
}
//recuperation des données
onMounted(async () => {
 fetchData()
})

const goToProfile = () => {
  router.push('/profil')
}

const precedent = () => {
  router.push('/home')
}

const logout = () => {
  router.push('/login')
}

const NewDiri = () => {
  router.push({path: '/NewDirigente', query:{title: 'NewDiri'}})
}


</script>