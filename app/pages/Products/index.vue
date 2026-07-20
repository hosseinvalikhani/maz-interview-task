<template>
  <div
    class="min-h-screen flex flex-col mt-6 mb-9 lg:flex-row lg:mb-11.5 gap-6"
  >
    <aside class="w-full flex flex-col gap-4 lg:w-66.5 shrink-0">
      <div class="bg-gray-0 border border-blue-50 rounded-3xl p-5 shadow-sm">
        <h3 class="text-tiny font-medium text-gray-700 mb-4">فیلتر و جستجو</h3>

        <div class="relative flex items-center mb-3">
          <label
            for="product-search"
            class="sr-only"
            >جستجو محصول</label
          >

          <input
            v-model="searchQuery"
            id="product-search"
            type="text"
            placeholder="جستجو محصول"
            aria-label="جستجو محصول"
            class="w-full py-2 pr-15.5 pl-10 h-10 border border-blue-50 rounded-xl text-tiny font-medium text-gray-900 outline-none focus:border-red-300 transition-colors"
            @keyup.enter="applySearch"
          />
          <button
            v-if="searchQuery"
            aria-label="پاک کردن جستجو"
            class="absolute left-4 cursor-pointer text-gray-600"
            @click="clearSearch"
          >
            <CloseIcon class="w-4 h-4 text-red-300" />
          </button>
          <button
            class="absolute right-4 text-lg text-gray-500 cursor-pointer"
            aria-label="جستجو"
            @click="applySearch"
          >
            <SearchIcon class="w-4 h-4 text-red-300" />
          </button>
          <div class="absolute right-11 border h-6 border-gray-50" />
        </div>

        <button
          @click="applySearch"
          :disabled="!searchQuery.trim()"
          class="w-full h-10 py-2 bg-red-300 text-gray-0 text-xs border-none rounded-xl font-bold cursor-pointer hover:bg-gray-700 transition-colors disabled:bg-red-200 disabled:cursor-not-allowed"
        >
          جستجو
        </button>
      </div>

      <div class="bg-gray-0 pt-4 pb-6 px-4 rounded-3xl">
        <div class="flex items-center justify-between">
          <h3 class="text-tiny font-medium text-gray-700">مرتب‌سازی</h3>
          <ArrowDownIcon class="w-4 h-4 text-gray-500" />
        </div>
        <div class="flex flex-col gap-5 mt-5">
          <RadioInput
            v-model="sortBy"
            value="count-asc"
            label="تعداد: کم به زیاد"
          />

          <RadioInput
            v-model="sortBy"
            value="count-desc"
            label="تعداد: زیاد به کم"
          />

          <RadioInput
            v-model="sortBy"
            value="rate-desc"
            label="رتبه: زیاد به کم"
          />

          <RadioInput
            v-model="sortBy"
            value="rate-asc"
            label="رتبه: کم به زیاد"
          />
        </div>
      </div>

      <div class="bg-gray-0 pt-4 pb-6 px-4 rounded-3xl">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-tiny font-medium text-gray-700">دسته‌بندی</h3>

          <ArrowDownIcon class="w-4 h-4 text-gray-500" />
        </div>

        <div class="flex flex-col gap-4">
          <CheckboxInput
            v-for="(count, name) in categories"
            :key="name"
            :name="name"
            :count="count"
            v-model="selectedCategories"
          />
        </div>
      </div>
    </aside>

    <div class="flex-1">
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
        v-else-if="products && products.length"
        class="grid grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <div
          v-if="appliedSearchQuery.trim() && filteredProducts.length === 0"
          class="h-100 w-full flex flex-col items-center justify-center col-span-1 md:col-span-2 lg:col-span-3"
        >
          <SearchIcon class="w-12 h-12 text-gray-300 mb-4 mx-auto" />
          <h3 class="text-lg font-bold text-gray-800 mb-2">
            نتیجه‌ای یافت نشد
          </h3>
          <p class="text-sm text-gray-500 mb-6">
            هیچ محصولی با عبارت "{{ appliedSearchQuery }}" پیدا نشد. لطفا کلمه
            دیگری را جستجو کنید یا فیلترها را پاک کنید.
          </p>
          <button
            @click="clearSearch"
            class="px-6 py-2 bg-red-300 text-gray-0 rounded-xl font-bold hover:bg-gray-700 transition-colors"
          >
            پاک کردن جستجو
          </button>
        </div>

        <template v-else>
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useProductsApi } from "~/composables/useProductsApi";

import type { SortOption } from "~/types/sort";
import type { Product } from "~/types/products";

import ProductCard from "~/components/base/ProductCard.vue";
import RadioInput from "~/components/base/RadioInput.vue";
import ProductCardSkeleton from "~/components/base/ProductCardSkeleton.vue";
import SearchIcon from "~/components/icons/SearchIcon.vue";
import CloseIcon from "~/components/icons/CloseIcon.vue";
import ArrowDownIcon from "~/components/icons/ArrowDownIcon.vue";
import CheckboxInput from "~/components/base/checkboxInput.vue";

const { getProducts } = useProductsApi();

const { data: products, pending, error } = getProducts();

const searchQuery = ref<string>("");
const appliedSearchQuery = ref<string>("");
const sortBy = ref<SortOption>("default");
const selectedCategories = ref<string[]>([]);

const categories = computed(() => {
  const counts: Record<string, number> = {};

  products.value?.forEach((product) => {
    counts[product.category] = (counts[product.category] || 0) + 1;
  });

  return counts;
});

const filteredProducts = computed(() => {
  if (!products.value) return [];

  let result = [...products.value];

  if (selectedCategories.value.length > 0) {
    result = result.filter((p) =>
      selectedCategories.value.includes(p.category),
    );
  }

  if (appliedSearchQuery.value.trim()) {
    const query = appliedSearchQuery.value.trim().toLowerCase();

    result = result.filter((product) =>
      product.title.toLowerCase().includes(query),
    );
  }

  return result.sort(sorters[sortBy.value]);
});

const sorters: Record<SortOption, (a: Product, b: Product) => number> = {
  default: () => 0,
  "rate-asc": (a, b) => a.rating.rate - b.rating.rate,
  "rate-desc": (a, b) => b.rating.rate - a.rating.rate,
  "count-asc": (a, b) => a.rating.count - b.rating.count,
  "count-desc": (a, b) => b.rating.count - a.rating.count,
};

const applySearch = () => {
  appliedSearchQuery.value = searchQuery.value;
};

const clearSearch = () => {
  searchQuery.value = "";
  appliedSearchQuery.value = "";
};
</script>
