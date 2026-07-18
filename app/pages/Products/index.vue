<template>
  <div class="flex flex-col mt-6 mb-9 lg:flex-row lg:mb-11.5">
    <div class="grid grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="product in products"
        class="flex flex-col items-center justify-center gap-4 h-71.5 rounded-3xl px-2 pt-2 pb-3 bg-gray-0 border border-gray-50 shadow-card"
      >
        <NuxtImg
          :src="product.image"
          :alt="product.description"
          class="h-40 aspect-square object-contain"
        />

        <p class="text-left px-2 font-extrabold max-w-50 truncate">
          {{ product.title }}
        </p>

        <div class="w-full px-2">
          <NuxtLink
            :to="`/product/${product.id}`"
            class="inline-flex justify-center w-full border-[1.5px] border-gray-50 text-red-300 rounded-2xl py-3 px-5"
          >
            <p>مشاهده جزئیات</p>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useProductsApi } from "~/composables/useProductsApi";
const { getProducts } = useProductsApi();

const { data: products, pending, error } = getProducts();
</script>
