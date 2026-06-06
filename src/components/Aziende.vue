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
            <v-btn @click="NewAzie">
              <v-icon>mdi-plus</v-icon>
              <span>Nouveau</span>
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
      v-model="Ragione_soc"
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
      class="elevation-1" 
      item-value="_id"   
    >
    <!-- Colonne Actions -->
    <template v-slot:[`item.opz`] ="{ item }">
     <v-select
     v-model="dropdownSelections[item._id]"
     :items="[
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
import Header from './Header.vue'
import axios from 'axios'

const router = useRouter()
const route  = useRoute()
const TitlePage = route.query.title
const items  = ref<Azienda[]>([])
const Ragione_soc = ref<string>('')
const Tipo   = ref<string>('A')
const results = ref([]) 

//objet reactif clé valeur
const dropdownSelections = reactive<{ [key: string]: string }>({})//stockage des choix par ligne
const errorMessage = ref<string>("");
const alertType = ref<"success" | "error" | "warning">("error");

//entete tableau 
const Headers = [
  {title: 'Opzione', key: 'opz'}, 
  {title: 'Id Unico', key: '_id'}, 
  {title: 'Codice Hub', key: 'Codice_Hub'},
  {title: 'Codice FMN', key: 'Codice_FMN'},
  {title: 'Id Azienda', key: 'Id_Aziend'},
  {title: 'Ragione Sociale', key: 'Ragione_soc'},
  {title: 'Cod.Fiscale', key: 'Codice_fisc'},
  {title: 'Partita IVA', key: 'Partita_Iva'},
  {title: 'Elenco Hub', key: 'Elenco_Hub'},
  {title: 'Sito Web', key: 'Sito_Web'},
  {title: 'Flag Reca', key: 'Flag_Rec'}
]

// interface Aziende qui décrit l'objet JavaScript/TypeScript tel qu’il est
interface Azienda {
  _id: string
  Codice_Hub : number
  Codice_FMN : number
  Id_Aziend  : number
  Ragione_soc: string
  Codice_fisc: string
  Partita_Iva: number
  Elenco_Hub : string
  Sito_Web   : string
  Flag_Rec   : string
}

//recuperation des données
const fetchData = async () => {
    
  try {
    const params: any = { Tipo: Tipo.value}
    if (Ragione_soc.value.trim() !=="") {
      params.Ragione_soc = Ragione_soc.value
   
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

//une fois que l'app est monté on ajoute les donné
 onMounted(async () => {
      fetchData()
})
 

const goToProfile = () => {
  router.push('/profil')
}
const precedent = () => {
  router.push('/home')
}

const NewAzie = () => {
  router.push({path: '/NewAzienda', query:{title: 'NewAzie'}})
}

const logout = () => {
  router.push('/login')
}

const ExecuteAction = (id: string) => {
  const action = dropdownSelections[id]
  console.log("ID", id, "Action Choisi", action);
  
}


//appel webservice IBM I
// const fetchData = async () => {
//  try {
//   const response = await axios.post('/api/web/services/WS_PERSO0F', {
    
//        "PrTipo":Tipo.value,
//        "PrRagSoci": Ragsocia.value
    
//   },{
//   headers: {
//     'Content-Type': 'application/json',
//   }
//  })

//    const data = await response.data
//    console.log(Ragsocia.value);
   
//    console.log(data);

//     items.value = data.datiA
   

//  } catch (error: any) {
//   const status = error.response?.status;
//   const message = error.response?.data?.message || "Erreur inconnue.";
//  }
// }
</script>