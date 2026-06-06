<template>
    <v-app-bar
      class="px-3 bar-font"
      color="#26C6DA"
      height="50"
      style="background-image: url('/src/assets/img/barImg.jpeg'); background-size: cover; background-position: center;"
    >
      <div class="text-center">
        <h2>Bienvenu {{ userName }}</h2>
      </div>
    </v-app-bar>

</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'

const userName = ref<string>('')

onMounted(() => {
    const userStr = localStorage.getItem('user')
    if (userStr !== null) {
        const user = JSON.parse(userStr) as {userName: string}

        userName.value = user.userName
    }
})


</script>