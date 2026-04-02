<script setup lang="ts">
interface Props {
  label: string
  loading?: boolean
  icon?: string
}

defineProps<Props>()
</script>

<template>
  <button>
    <UIcon
      v-if="icon"
      :name="icon"
      class="text-xl"
    />
    <span v-if="!loading">{{ label }}</span>
    <span v-else>جاري التحميل...</span>
  </button>
</template>
