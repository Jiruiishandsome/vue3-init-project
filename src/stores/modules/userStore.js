import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore(
  'reservation-user',
  () => {
    const token = ref('')

    const setToken = (newToken) => {
      token.value = newToken
    }

    const removeToken = () => {
      token.value = ''
    }

    const userInfo = ref({})

    const setUserInfo = (newUserInfo) => {
      userInfo.value = newUserInfo
    }
    const removeUserInfo = () => {
      userInfo.value = {}
    }
    return {
      token,
      setToken,
      removeToken,
      userInfo,
      setUserInfo,
      removeUserInfo
    }
  },
  {
    persist: {
      paths: ['token', 'userInfo']
    }
  }
)
