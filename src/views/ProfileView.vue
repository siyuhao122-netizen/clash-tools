<script setup lang="ts">
import { useUserStore } from '../stores/user'

const userStore = useUserStore()
</script>

<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold mb-6">我的</h1>

    <div class="bg-card rounded-xl p-4 mb-4">
      <div class="text-sm text-gray-400 mb-1">用户ID</div>
      <div class="font-mono text-sm">{{ userStore.userId || '加载中...' }}</div>
    </div>

    <div class="bg-card rounded-xl p-4">
      <div class="text-sm text-gray-400 mb-1">版本</div>
      <div class="font-medium">1.0.0</div>
    </div>
  </div>
</template>