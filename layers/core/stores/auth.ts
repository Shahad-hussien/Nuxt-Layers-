export interface User {
  id: string
  name: string
  email: string
}

export const useAuthStore = defineStore('auth', () => {
  // State (the memory)
  const currentUser = ref<User | null>(null)
  // Getters (the calculations)
  const isLoggedIn = computed(() => !!currentUser.value)
  // Actions (the Doers-functions)
  function login(userData: User) {
    currentUser.value = userData
  }

  function logout() {
    currentUser.value = null
  }

  // return the things we want the rest of the app to be able to use
  return {
    currentUser,
    isLoggedIn,
    login,
    logout
  }
})
