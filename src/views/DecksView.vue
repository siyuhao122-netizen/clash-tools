<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import { supabase } from '../composables/supabase'
import type { Deck } from '../types'
import { cards, getCardById } from '../assets/cardData'

const userStore = useUserStore()
const decks = ref<Deck[]>([])
const showForm = ref(false)
const newDeck = ref({ name: '', cards: [] as string[], note: '' })

async function loadDecks() {
  if (!userStore.userId) return
  const { data } = await supabase
    .from('deck')
    .select('*')
    .eq('user_id', userStore.userId)
    .order('created_at', { ascending: false })
  if (data) decks.value = data
}

async function saveDeck() {
  if (!userStore.userId || newDeck.value.cards.length !== 8) return
  await supabase.from('deck').insert({
    user_id: userStore.userId,
    name: newDeck.value.name,
    cards: newDeck.value.cards,
    note: newDeck.value.note
  })
  newDeck.value = { name: '', cards: [], note: '' }
  showForm.value = false
  await loadDecks()
}

function toggleCard(cardId: string) {
  const idx = newDeck.value.cards.indexOf(cardId)
  if (idx > -1) {
    newDeck.value.cards.splice(idx, 1)
  } else if (newDeck.value.cards.length < 8) {
    newDeck.value.cards.push(cardId)
  }
}

onMounted(loadDecks)
</script>

<template>
  <div class="p-4">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">卡组</h1>
      <button
        @click="showForm = !showForm"
        class="bg-primary px-4 py-2 rounded-lg text-sm font-medium"
      >
        {{ showForm ? '取消' : '+ 新建' }}
      </button>
    </div>

    <!-- 新建卡组表单 -->
    <div v-if="showForm" class="bg-card rounded-xl p-4 mb-4">
      <input
        v-model="newDeck.name"
        placeholder="卡组名称"
        class="w-full bg-dark rounded-lg px-4 py-3 mb-4 text-white placeholder-gray-500"
      />

      <div class="text-sm text-gray-400 mb-2">选择8张卡牌 ({{ newDeck.cards.length }}/8)</div>
      <div class="grid grid-cols-4 gap-2 mb-4">
        <button
          v-for="card in cards"
          :key="card.id"
          @click="toggleCard(card.id)"
          class="p-2 rounded-lg text-center transition-all"
          :class="newDeck.cards.includes(card.id) ? 'bg-secondary' : 'bg-dark'"
        >
          <div class="text-2xl mb-1">{{ card.id === 'knight' ? '🛡️' : card.id === 'archers' ? '🏹' : '⚔️' }}</div>
          <div class="text-xs">{{ card.name }}</div>
          <div class="text-xs text-gray-400">{{ card.elixir }}费</div>
        </button>
      </div>

      <button
        @click="saveDeck"
        :disabled="newDeck.cards.length !== 8 || !newDeck.name"
        class="w-full bg-primary py-3 rounded-lg font-medium disabled:opacity-50"
      >
        保存卡组
      </button>
    </div>

    <!-- 卡组列表 -->
    <div v-if="decks.length === 0" class="text-center text-gray-400 py-8">
      还没有卡组
    </div>

    <div v-for="deck in decks" :key="deck.id" class="bg-card rounded-xl p-4 mb-3">
      <div class="font-medium mb-2">{{ deck.name }}</div>
      <div class="flex gap-2 flex-wrap">
        <div
          v-for="cardId in deck.cards"
          :key="cardId"
          class="bg-dark px-2 py-1 rounded text-sm"
        >
          {{ getCardById(cardId)?.name || cardId }}
        </div>
      </div>
    </div>
  </div>
</template>