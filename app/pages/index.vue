<script setup lang="ts">
import ProductListIcon from "~/components/icons/ProductListIcon.vue";
</script>

<template>
  <section class="h-dvh flex flex-col items-center justify-center">
    <NuxtLink
      to="/products"
      class="inline-flex items-center gap-2 rounded-md bg-red-200 px-6 py-3 text-sm font-semibold text-gray-0 shadow-sm transition-all duration-200 hover:bg-red-300 hover:shadow-lg hover:shadow-red-300/25"
    >
      <ProductListIcon class="w-6 h-6 text-gray-0" />
      <span> لیست محصولات</span>
    </NuxtLink>
  </section>
</template>
