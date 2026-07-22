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

  <div
    v-if="status !== 'idle'"
    class="min-h-screen flex flex-col mt-6 mb-9 lg:flex-row lg:mb-11.5 gap-6"
  >
    <div class="w-full lg:w-66.5 shrink-0 flex flex-col gap-4">
      <button
        @click="toggleShowSidebar"
        aria-label="نمایش یا مخفی کردن فیلترها"
        class="lg:hidden w-full h-12 bg-gray-0 border border-blue-50 rounded-3xl px-5 text-tiny font-medium text-gray-700 shadow-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-gray-50"
      >
        <span>{{
          showSidebar ? "مخفی کردن فیلترها و جستجو" : "نمایش فیلترها"
        }}</span>
        <ArrowDownIcon
          class="w-4 h-4 text-gray-500 transition-transform duration-300"
          :class="showSidebar ? 'rotate-180' : ''"
        />
      </button>

      <aside
        class="flex flex-col gap-4"
        :class="showSidebar ? 'flex' : 'hidden lg:flex'"
      >
        <div class="bg-gray-0 border border-blue-50 rounded-3xl p-5 shadow-sm">
          <h3 class="text-tiny font-medium text-gray-700 mb-4">
            فیلتر و جستجو
          </h3>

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

        <div
          v-if="products?.length"
          class="bg-gray-0 pt-4 pb-6 px-4 rounded-3xl"
        >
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
    </div>

    <div class="flex-1 w-full">
      <div
        class="flex flex-col md:flex-row items-center justify-between gap-4 md:min-h-16 h-auto rounded-3xl shadow-xs mb-6 bg-gray-0 py-4 pr-6 pl-4"
      >
        <span class="min-w-30 text-sm font-medium text-gray-900">
          فیلترهای اعمال شده
        </span>
        <div
          v-if="activeFilters.length > 0"
          class="flex items-center gap-2 flex-wrap max-h-20 md:max-h-40"
          :class="{ 'overflow-y-auto': activeFilters.length > 3 }"
        >
          <Badge
            v-for="filter in activeFilters"
            :key="filter.id"
            :title="filter.title"
            :icon="filter.icon"
            @remove="removeFilter(filter)"
          />
        </div>
      </div>

      <div
        v-if="status === 'pending'"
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
        <div
          v-if="products?.length === 0"
          class="h-100 w-full flex flex-col items-center justify-center col-span-1 md:col-span-2 lg:col-span-3"
        >
          <p class="text-3xl text-black-0 mb-6">کالایی موجود نیست!!</p>
        </div>

        <div
          v-else-if="appliedSearchQuery.trim() && filteredProducts.length === 0"
          class="h-100 w-full flex flex-col items-center justify-center col-span-1 md:col-span-2 lg:col-span-3"
        >
          <SearchIcon class="w-12 h-12 text-gray-300 mb-4 mx-auto" />
          <h3 class="text-lg font-bold text-gray-800 mb-2">
            نتیجه‌ای یافت نشد
          </h3>
          <p class="inline-flex text-sm text-gray-500 mb-6">
            هیچ محصولی با عبارت
            <span class="max-w-20 truncate"> "{{ appliedSearchQuery }}" </span>
            پیدا نشد. لطفا کلمه دیگری را جستجو کنید یا کلمه جستجو شده را پاک
            کنید.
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
import type { Component } from "vue";

import { useProductsApi } from "~/composables/useProductsApi";

import type { SortOption, ActiveFilter } from "~/types/filters";
import type { Product } from "~/types/products";

import ProductCard from "~/components/base/ProductCard.vue";
import RadioInput from "~/components/base/RadioInput.vue";
import ProductCardSkeleton from "~/components/base/ProductCardSkeleton.vue";
import SearchIcon from "~/components/icons/SearchIcon.vue";
import CloseIcon from "~/components/icons/CloseIcon.vue";
import ArrowDownIcon from "~/components/icons/ArrowDownIcon.vue";
import CheckboxInput from "~/components/base/checkboxInput.vue";
import Badge from "~/components/base/Badge.vue";
import SortDescendingIcon from "~/components/icons/SortDescendingIcon.vue";
import SortAcendingIcon from "~/components/icons/SortAcendingIcon.vue";
import PageLoading from "~/components/base/PageLoading.vue";

const { getProducts } = useProductsApi();

const { data: products, error, refresh, status } = getProducts();

const searchQuery = ref<string>("");
const appliedSearchQuery = ref<string>("");
const sortBy = ref<SortOption>("default");
const selectedCategories = ref<string[]>([]);
const showSidebar = ref(true);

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

const activeFilters = computed<ActiveFilter[]>(() => {
  const filters: ActiveFilter[] = [];

  if (appliedSearchQuery.value.trim()) {
    filters.push({
      id: "search",
      type: "search",
      title: appliedSearchQuery.value,
      icon: SearchIcon,
    });
  }

  if (sortBy.value !== "default") {
    let sortTitle = "";
    let sortIcon: Component = SortDescendingIcon;

    switch (sortBy.value) {
      case "count-asc":
        sortTitle = "تعداد: کم به زیاد";
        sortIcon = SortAcendingIcon;
        break;
      case "count-desc":
        sortTitle = "تعداد: زیاد به کم";
        sortIcon = SortDescendingIcon;
        break;
      case "rate-asc":
        sortTitle = "رتبه: کم به زیاد";
        sortIcon = SortAcendingIcon;
        break;
      case "rate-desc":
        sortTitle = "رتبه: زیاد به کم";
        sortIcon = SortDescendingIcon;
        break;
    }

    filters.push({
      id: `sort-${sortBy.value}`,
      type: "sort",
      title: sortTitle,
      icon: sortIcon,
    });
  }

  selectedCategories.value.forEach((category) => {
    filters.push({
      id: `category-${category}`,
      type: "category",
      title: category,
    });
  });

  return filters;
});

const removeFilter = (filter: ActiveFilter) => {
  switch (filter.type) {
    case "search":
      clearSearch();
      break;
    case "sort":
      sortBy.value = "default";
      break;
    case "category":
      selectedCategories.value = selectedCategories.value.filter(
        (category) => category !== filter.title,
      );
      break;
  }
};

const applySearch = () => {
  if (!searchQuery.value.trim()) {
    return;
  }
  appliedSearchQuery.value = searchQuery.value;
};

const clearSearch = () => {
  searchQuery.value = "";
  appliedSearchQuery.value = "";
};

const toggleShowSidebar = () => {
  showSidebar.value = !showSidebar.value;
};
</script>
