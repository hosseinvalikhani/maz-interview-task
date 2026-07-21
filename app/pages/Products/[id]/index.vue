<template>
  <div class="min-h-screen">
    <nav class="my-6.5 lg:my-6">
      <ul class="flex items-center">
        <li>
          <NuxtLink to="/"
            ><HomeIcon class="w-4.5 h-4.5 text-gray-500"
          /></NuxtLink>
        </li>
        <li><ArrowLeftIcon class="w-5 h-5 text-gray-500" /></li>
        <li class="text-sm font-bold text-gray-500">
          <NuxtLink to="/products/">لیست محصولات</NuxtLink>
        </li>
        <li><ArrowLeftIcon class="w-5 h-5 text-gray-500" /></li>
        <li class="text-sm font-bold text-gray-500">{{ product?.title }}</li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { useProductsDetail } from "~/composables/useProductDetailApi";

import ArrowLeftIcon from "~/components/icons/ArrowLeftIcon.vue";
import HomeIcon from "~/components/icons/HomeIcon.vue";

const route = useRoute();
const id = route.params.id as string;

const { getProductById } = useProductsDetail(id);

const { data: product, pending, error } = getProductById();
</script>
