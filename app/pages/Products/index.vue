<template>
  <div class="min-h-screen flex flex-col mt-6 mb-9 lg:flex-row lg:mb-11.5">
    <div
      v-if="pending"
      class="grid grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <ProductCardSkeleton
        v-for="item in 12"
        :key="item"
      />
    </div>

    <div
      v-else
      class="grid grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { useProductsApi } from "~/composables/useProductsApi";

import ProductCard from "~/components/base/ProductCard.vue";
import ProductCardSkeleton from "~/components/base/ProductCardSkeleton.vue";

const { getProducts } = useProductsApi();

const { data: products, pending, error } = getProducts();
</script>
