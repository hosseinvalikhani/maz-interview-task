<template>
  <main
    class="min-h-screen bg-gray-15 z-50 flex flex-col items-center justify-center gap-4 px-6 py-10"
  >
    <NotFoundIcon class="w-60 h-60 lg:w-100 lg:h-100 xl:w-120 xl:h-120" />
    <p class="text-xl font-medium">صفحه مورد نظر یافت نشد.</p>

    <NuxtLink
      to="/"
      class="inline-flex items-center gap-2 rounded-md bg-red-300 px-6 py-3 text-sm font-semibold text-gray-0 shadow-sm transition-all duration-200 hover:bg-blue-900 hover:shadow-lg hover:text-gray-0"
    >
      <HomeIcon class="w-6 h-6 text-gray-0" />
      <span>صفحه اصلی</span>
    </NuxtLink>
  </main>
</template>

<script setup lang="ts">
import HomeIcon from "./components/icons/HomeIcon.vue";
import NotFoundIcon from "./components/icons/NotFoundIcon.vue";
</script>
