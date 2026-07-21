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

    <div
      class="flex flex-col gap-6 px-4 py-6 bg-gray-0 rounded-3xl lg:px-6 lg:pt-8 lg:pb-6"
    >
      <h1 class="text-lg font-bold text-blue-900">{{ product?.title }}</h1>
      <div class="relative flex flex-col items-center justify-center">
        <NuxtImg
          :src="product?.image"
          :alt="product?.description"
          class="h-58.75 aspect-square object-contain lg:h-77.5"
        />
        <div
          class="absolute flex items-center justify-center top-2 right-2 w-10 h-10 bg-black-0/50 rounded-[13px]"
        >
          <MagnifierIcon class="w-6 h-6 text-gray-0" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductsDetail } from "~/composables/useProductDetailApi";

import ArrowLeftIcon from "~/components/icons/ArrowLeftIcon.vue";
import HomeIcon from "~/components/icons/HomeIcon.vue";
import MagnifierIcon from "~/components/icons/MagnifierIcon.vue";

const route = useRoute();
const id = route.params.id as string;

const { getProductById } = useProductsDetail(id);

const { data: product, pending, error } = getProductById();
</script>
