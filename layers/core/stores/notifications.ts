export const useNotificationStore = defineStore('notifications', () => {
  // State (the memory)
  const unreadCount = ref(0)
  // Getters (the calculations)
  const hasNotifications = computed(() => unreadCount.value > 0)
  // Actions (The Doers - functions)
  function addNotifications() {
    unreadCount.value += 1
  }
  function clearAll() {
    unreadCount.value = 0
  }
  return {
    clearAll,
    addNotifications,
    unreadCount,
    hasNotifications
  }
})
