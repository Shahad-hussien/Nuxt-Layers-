<script setup lang="ts">
interface Profile {
  company: string
  email: string
}

const { data: profile, pending, error } = await useFetch<Profile>('https://api.company.com/v1/profile')
</script>

<template>
  <div>
    <h1>Merchant Profile Details</h1>
    <div v-if="pending">
      <p>Loading Profile...</p>
    </div>
    <div v-else-if="error">
      <p>Something Went Wrong</p>
    </div>
    <div v-else>
      <ul>
        <li>Company: {{ profile?.company }}</li>
        <li>Email: {{ profile?.email }}</li>
      </ul>
    </div>
  </div>
</template>
