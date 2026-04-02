<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({
  layout: 'auth'
})

const email = ref('')
const password = ref('')
const isLoading = ref(false)

const handleLogin = async () => {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    alert('تم تسجيل الدخول افتراضياً')
  }, 1000)
}
</script>

<template>
  <div>
    <div class="text-center mb-6">
      <UIcon
        name="i-solar-shield-user-bold-duotone"
        class="text-5xl text-blue-600 mx-auto"
      />
      <h2 class="mt-2 text-2xl font-bold text-gray-900">
        بوابة التاجر
      </h2>
    </div>

    <form
      class="space-y-6"
      @submit.prevent="handleLogin"
    >
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">البريد الإلكتروني</label>
          <div class="mt-1 relative">
            <input
              v-model="email"
              type="email"
              required
              class="block w-full py-2 px-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">كلمة المرور</label>
          <div class="mt-1 relative">
            <input
              v-model="password"
              type="password"
              required
              class="block w-full py-2 px-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
          </div>
        </div>
      </div>

      <BaseButton
        label="تسجيل الدخول"
        :loading="isLoading"
        icon="i-solar-login-2-bold"
      />
    </form>
  </div>
</template>
