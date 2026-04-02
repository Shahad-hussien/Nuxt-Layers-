<script setup lang="ts">
definePageMeta({
  middleware: [
    () => {
      return navigateTo('/login')
    }
  ]
})
</script>

<template>
  <div class="flex items-center justify-center min-h-[50vh]">
    <UIcon
      name="i-solar-spinner-bold-duotone"
      class="animate-spin text-4xl text-blue-500"
    />
    <p>جاري التوجه الى صفحة تسجيل الدخول...</p>
  </div>
</template>
