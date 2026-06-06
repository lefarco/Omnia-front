<template>
    <Header></Header>
    <v-container class="d-flex justify-center align-center" style="height: 100vh;">
      <v-row class="d-flex" justify="center" align="center" > 
        
        <v-col cols="auto"> 
          <v-sheet
           class="hover-sheet"          
           height="400"
           width="400"
           elevation = '9'
           @click="Aziende">
           <div class="text">Aziende</div>
          </v-sheet> 
        </v-col>
        <v-divider vertical></v-divider>
        <v-col cols="auto">
          <v-sheet 
           class="hover-sheet"
           height="400" 
           width="400"
           @click="Dirigenti">
          <div class="text">Dirigenti</div>
          </v-sheet>
        </v-col>

      </v-row>
    </v-container>
</template>

<script>
import Header from '@/components/Header.vue'
import { useRouter } from 'vue-router'

export default {
  name: 'Home', 
  components: {
    Header
  },
  setup(){

    const router = useRouter()

    const Aziende = () => {
    router.push({path: '/Aziende', query:{title: 'Aziende'}})
  }
    const Dirigenti = () => {
    router.push({path: '/Dirigenti', query:{title: 'Dirigenti'}})
  }

  return {
    Aziende,
    Dirigenti
  }
}
}
</script>

<style scoped>
.hover-sheet {
transition: background-color 0.3s ease;
cursor: pointer;
background-color: rgb(82, 81, 80);
display: flex;
align-items: center;
justify-content: center;
font-family: 'Segoe UI' /*'Roboto', 'Arial', sans-serif*/;
font-size: 1.5rem;
text-align: center;
}
.hover-sheet:hover {
  background-color: rgb(155, 155, 153);
}
</style>