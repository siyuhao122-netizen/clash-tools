<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useUserStore } from '../stores/user'
import { supabase } from '../composables/supabase'
import type { ShieldTimer } from '../types'

const userStore = useUserStore()
const shieldTimers = ref<ShieldTimer[]>([])
const currentTime = ref(Date.now())
let timerInterval: number | null = null

function formatTime(ms: number): string {
  if (ms <= 0) return '00:00:00'
  const h = Math.floor(ms / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  const s = Math.floor((ms % 60000) / 1000)
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

function getRemainingTime(endTime: string): number {
  return new Date(endTime).getTime() - currentTime.value
}

async function loadTimers() {
  if (!userStore.userId) return
  const { data } = await supabase
    .from('shield_timer')
    .select('*')
    .eq('user_id', userStore.userId)
    .order('end_time', { ascending: true })
  if (data) shieldTimers.value = data
}

async function addTimer() {
  if (!userStore.userId) return
  const endTime = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString()
  await supabase.from('shield_timer').insert({
    user_id: userStore.userId,
    end_time: endTime,
    label: '护盾'
  })
  await loadTimers()
}

onMounted(() => {
  loadTimers()
  timerInterval = window.setInterval(() => {
    currentTime.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})
</script>

<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold text-primary mb-6">Clash Tools</h1>

    <!-- 护盾计时 -->
    <div class="bg-card rounded-xl p-4 mb-4">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-semibold">护盾计时</h2>
        <button
          @click="addTimer"
          class="bg-primary px-4 py-2 rounded-lg text-sm font-medium"
        >
          + 添加
        </button>
      </div>

      <div v-if="shieldTimers.length === 0" class="text-gray-400 text-center py-4">
        暂无计时器
      </div>

      <div v-for="timer in shieldTimers" :key="timer.id" class="border-b border-gray-700 py-3 last:border-0">
        <div class="text-sm text-gray-400">{{ timer.label }}</div>
        <div class="text-2xl font-mono text-secondary" :class="{ 'text-primary': getRemainingTime(timer.end_time) <= 0 }">
          {{ formatTime(getRemainingTime(timer.end_time)) }}
        </div>
      </div>
    </div>

    <!-- 快捷入口 -->
    <div class="grid grid-cols-2 gap-4">
      <div class="bg-card rounded-xl p-4">
        <div class="text-3xl mb-2">⚔️</div>
        <div class="font-medium">卡组</div>
      </div>
      <div class="bg-card rounded-xl p-4">
        <div class="text-3xl mb-2">📊</div>
        <div class="font-medium">战绩</div>
      </div>
    </div>
  </div>
</template>