<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  { name: 'home', path: '/', icon: '🏠', label: '首页' },
  { name: 'decks', path: '/decks', icon: '⚔️', label: '卡组' },
  { name: 'records', path: '/records', icon: '📊', label: '战绩' },
  { name: 'profile', path: '/profile', icon: '👤', label: '我的' },
]
</script>

<template>
  <nav class="fixed bottom-0 left-0 right-0 bg-card border-t border-gray-700">
    <div class="flex">
      <router-link
        v-for="tab in tabs"
        :key="tab.name"
        :to="tab.path"
        class="flex-1 py-3 text-center transition-colors"
        :class="route.path === tab.path ? 'text-primary' : 'text-gray-400'"
      >
        <div class="text-2xl mb-1">{{ tab.icon }}</div>
        <div class="text-xs">{{ tab.label }}</div>
      </router-link>
    </div>
  </nav>
</template>