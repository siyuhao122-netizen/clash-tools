import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../composables/supabase'

export const useUserStore = defineStore('user', () => {
  const userId = ref<string | null>(null)
  const loading = ref(false)

  async function login() {
    loading.value = true
    const { data, error } = await supabase.auth.signInAnonymously()
    if (data?.user) {
      userId.value = data.user.id
    }
    loading.value = false
    return { error }
  }

  async function init() {
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      userId.value = user.id
    } else {
      await login()
    }
  }

  return { userId, loading, init, login }
})