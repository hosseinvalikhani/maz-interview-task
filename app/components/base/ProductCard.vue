<template>
  <div
    class="flex flex-col items-center justify-center gap-4 h-71.5 rounded-3xl px-2 pt-2 pb-3 bg-gray-0 border border-gray-50 shadow-card"
  >
    <NuxtImg
      :src="product.image"
      :alt="product.description"
      class="h-41.5 aspect-square object-contain"
    />

    <p
      class="text-left px-2 text-blue-900 font-extrabold max-w-35 xl:max-w-55 truncate"
    >
      {{ product.title }}
    </p>

    <div class="w-full px-2">
      <NuxtLink
        :to="`/product/${product.id}`"
        class="inline-flex justify-center items-center w-full border-[1.5px] max-h-10 border-gray-50 text-red-300 rounded-2xl py-3 px-5"
      >
        <p>مشاهده جزئیات</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from "~/types/products";

defineProps<{
  product: Product;
}>();
</script>
