<template>
  <div
    v-if="status === 'idle'"
    class="min-h-screen flex flex-col items-center justify-center"
  >
    <PageLoading />
  </div>

  <div
    v-else-if="status === 'error'"
    class="min-h-screen flex flex-col items-center justify-center space-y-4"
  >
    <p class="text-xl font-medium text-black-0">خطایی رخ داد</p>
    <button
      aria-label="تلاش مجدد"
      @click="() => refresh()"
      class="inline-flex items-center cursor-pointer gap-2 rounded-md bg-red-200 px-6 py-3 text-sm font-semibold text-gray-0 shadow-sm transition-all duration-200 hover:bg-red-300 hover:shadow-lg hover:shadow-red-300/25"
    >
      تلاش مجدد
    </button>
  </div>

  <template v-else-if="status === 'pending'">
    <div class="min-h-screen space-y-3">
      <div
        class="w-70 h-10 bg-gray-200 animate-pulse rounded-2xl my-6.5 lg:my-6"
      ></div>

      <div class="w-full h-80 bg-gray-200 animate-pulse rounded-2xl"></div>

      <div
        v-for="item in 5"
        class="w-full h-12 bg-gray-200 animate-pulse rounded-2xl"
      ></div>
    </div>
  </template>

  <div
    v-else-if="status === 'success' && !!product"
    class="min-h-screen"
  >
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
        <li
          class="text-sm font-bold text-gray-500 max-w-34 truncate md:max-w-full"
        >
          {{ product?.title }}
        </li>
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
          loading="lazy"
        />
        <div
          class="absolute flex items-center justify-center top-2 right-2 w-10 h-10 bg-black-0/50 rounded-[13px]"
        >
          <MagnifierIcon class="w-6 h-6 text-gray-0" />
        </div>
      </div>
    </div>

    <div class="p-4 bg-gray-0 mt-6 mb-9.5 rounded-3xl">
      <h2 class="text-xl font-bold text-blue-900 mb-4">مشخصات فنی</h2>
      <table class="w-full">
        <tbody class="space-y-4">
          <tr class="flex flex-col gap-3 justify-center w-full lg:flex-row">
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-sm font-medium text-gray-600 min-h-12 h-auto bg-gray-25 lg:rounded-l-none lg:w-43"
            >
              <span> قیمت </span>
            </td>
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-tiny font-bold text-gray-800 min-h-12 h-auto bg-gray-25 lg:rounded-r-none"
            >
              {{ product?.price }}
            </td>
          </tr>

          <tr class="flex flex-col gap-3 justify-center w-full lg:flex-row">
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-sm font-medium text-gray-600 min-h-12 h-auto bg-gray-25 lg:rounded-l-none lg:w-43"
            >
              <span> توضیحات </span>
            </td>
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-tiny font-bold text-gray-800 min-h-12 h-auto bg-gray-25 lg:rounded-r-none"
            >
              {{ product?.description }}
            </td>
          </tr>

          <tr class="flex flex-col gap-3 justify-center w-full lg:flex-row">
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-sm font-medium text-gray-600 min-h-12 h-auto bg-gray-25 lg:rounded-l-none lg:w-43"
            >
              <span> دسته بندی </span>
            </td>
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-tiny font-bold text-gray-800 min-h-12 h-auto bg-gray-25 lg:rounded-r-none"
            >
              {{ product?.category }}
            </td>
          </tr>

          <tr class="flex flex-col gap-3 justify-center w-full lg:flex-row">
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-sm font-medium text-gray-600 min-h-12 h-auto bg-gray-25 lg:rounded-l-none lg:w-43"
            >
              <span> رتبه </span>
            </td>
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-tiny font-bold text-gray-800 min-h-12 h-auto bg-gray-25 lg:rounded-r-none"
            >
              {{ product?.rating?.rate }}
            </td>
          </tr>

          <tr class="flex flex-col gap-3 justify-center w-full lg:flex-row">
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-sm font-medium text-gray-600 min-h-12 h-auto bg-gray-25 lg:rounded-l-none lg:w-43"
            >
              <span> تعداد </span>
            </td>
            <td
              class="flex items-center w-full py-3 px-4 rounded-2xl text-tiny font-bold text-gray-800 min-h-12 h-auto bg-gray-25 lg:rounded-r-none"
            >
              {{ product?.rating.count }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div
    v-else
    class="min-h-screen flex flex-col items-center justify-center"
  >
    <p class="text-xl text-red-300 font-bold">کالایی یافت نشد!</p>
  </div>
</template>

<script setup lang="ts">
import { useProductsDetail } from "~/composables/useProductDetailApi";

import ArrowLeftIcon from "~/components/icons/ArrowLeftIcon.vue";
import HomeIcon from "~/components/icons/HomeIcon.vue";
import MagnifierIcon from "~/components/icons/MagnifierIcon.vue";
import CircleLoadingIcon from "~/components/icons/CircleLoadingIcon.vue";
import PageLoading from "~/components/base/PageLoading.vue";

const route = useRoute();
const id = route.params.id as string;

const { getProductById } = useProductsDetail(id);

const { data: product, error, refresh, status } = getProductById();
</script>
