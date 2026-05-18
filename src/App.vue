<script setup lang="ts">
import { onMounted } from 'vue'
import { useUserStore } from './stores/user'
import BottomNav from './components/BottomNav.vue'

const userStore = useUserStore()

onMounted(async () => {
  await userStore.init()
})
</script>

<template>
  <div class="min-h-screen pb-16">
    <router-view />
    <BottomNav />
  </div>
</template>