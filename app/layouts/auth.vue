<template>
  <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 p-6 font-sans">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200 mb-4">
          <UIcon
            name="i-solar-pencile-bold-duotone"
            class="text-3xl"
          />
        </div>
        <h1 class="text-2xl font-bold text-slate-900 tracking-tight">
          Welcome Back
        </h1>
        <p class="text-slate-500 text-sm mt-1">
          Please enter your details to access your account.
        </p>
      </div>

      <main class="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-8 md:p-10">
        <slot />
      </main>

      <footer class="mt-8 text-center text-xs text-slate-400">
        &copy; {{ new Date().getFullYear() }} All rights reserved.
      </footer>
    </div>
  </div>
</template>

<style scoped>
/* Optional: Soft entry animation for the layout */
main {
  animation: slideUp 0.4s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
