<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import { supabase } from '../composables/supabase'
import type { Battle, Deck } from '../types'

const userStore = useUserStore()
const battles = ref<(Battle & { deck?: Deck })[]>([])
const decks = ref<Deck[]>([])
const showForm = ref(false)
const newBattle = ref({ deck_id: '', result: 'win' as const, mode: '挑战' })

async function loadDecks() {
  if (!userStore.userId) return
  const { data } = await supabase.from('deck').select('*').eq('user_id', userStore.userId)
  if (data) decks.value = data
}

async function loadBattles() {
  if (!userStore.userId) return
  const { data } = await supabase
    .from('battle')
    .select('*, deck(*)')
    .eq('user_id', userStore.userId)
    .order('created_at', { ascending: false })
    .limit(20)
  if (data) battles.value = data
}

async function saveBattle() {
  if (!userStore.userId || !newBattle.value.deck_id) return
  await supabase.from('battle').insert({
    user_id: userStore.userId,
    deck_id: newBattle.value.deck_id,
    result: newBattle.value.result,
    mode: newBattle.value.mode
  })
  newBattle.value = { deck_id: '', result: 'win', mode: '挑战' }
  showForm.value = false
  await loadBattles()
}

onMounted(() => { loadDecks(); loadBattles() })
</script>

<template>
  <div class="p-4">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">战绩</h1>
      <button
        @click="showForm = !showForm"
        class="bg-primary px-4 py-2 rounded-lg text-sm font-medium"
      >
        {{ showForm ? '取消' : '+ 记录' }}
      </button>
    </div>

    <!-- 新增战绩 -->
    <div v-if="showForm" class="bg-card rounded-xl p-4 mb-4">
      <div class="mb-4">
        <div class="text-sm text-gray-400 mb-2">选择卡组</div>
        <select
          v-model="newBattle.deck_id"
          class="w-full bg-dark rounded-lg px-4 py-3 text-white"
        >
          <option value="" disabled>选择卡组</option>
          <option v-for="deck in decks" :key="deck.id" :value="deck.id">
            {{ deck.name }}
          </option>
        </select>
      </div>

      <div class="mb-4">
        <div class="text-sm text-gray-400 mb-2">结果</div>
        <div class="flex gap-2">
          <button
            @click="newBattle.result = 'win'"
            class="flex-1 py-3 rounded-lg font-medium transition-all"
            :class="newBattle.result === 'win' ? 'bg-green-600' : 'bg-dark'"
          >
            胜利
          </button>
          <button
            @click="newBattle.result = 'loss'"
            class="flex-1 py-3 rounded-lg font-medium transition-all"
            :class="newBattle.result === 'loss' ? 'bg-red-600' : 'bg-dark'"
          >
            失败
          </button>
        </div>
      </div>

      <button
        @click="saveBattle"
        :disabled="!newBattle.deck_id"
        class="w-full bg-primary py-3 rounded-lg font-medium disabled:opacity-50"
      >
        保存
      </button>
    </div>

    <!-- 战绩列表 -->
    <div v-if="battles.length === 0" class="text-center text-gray-400 py-8">
      暂无战绩记录
    </div>

    <div v-for="battle in battles" :key="battle.id" class="bg-card rounded-xl p-4 mb-3 flex items-center">
      <div
        class="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mr-4"
        :class="battle.result === 'win' ? 'bg-green-600' : 'bg-red-600'"
      >
        {{ battle.result === 'win' ? 'W' : 'L' }}
      </div>
      <div>
        <div class="font-medium">{{ battle.deck?.name || '未知卡组' }}</div>
        <div class="text-sm text-gray-400">{{ battle.mode }} · {{ new Date(battle.created_at).toLocaleDateString() }}</div>
      </div>
    </div>
  </div>
</template>