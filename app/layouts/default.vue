<template>
  <div class="min-h-screen flex flex-col bg-blue-50">
    <Header />

    <main class="flex-1 px-4 lg:px-20 xl:px-41">
      <slot />
    </main>

    <Footer />
  </div>
</template>
<script setup lang="ts">
import Header from "~/components/layout/Header.vue";
import Footer from "~/components/layout/Footer.vue";
</script>
