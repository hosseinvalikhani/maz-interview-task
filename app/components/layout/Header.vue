<template>
  <header
    class="sticky top-0 flex justify-between h-18 z-50 bg-gray-0 p-4 rounded-t-lg rounded-b-2xl shadow-sm lg:justify-end lg:p-10 lg:h-30 lg:gap-24.75 lg:px-20 xl:gap-57.5 xl:px-41"
  >
    <button
      class="p-3 bg-gray-0 outline outline-red-300 rounded-lg hover:cursor-pointer lg:hidden"
      aria-label="Open menu"
    >
      <HamburgerIcon class="w-4 h-4 text-red-300" />
    </button>

    <nav
      class="hidden lg:block mt-2"
      aria-label="منوی اصلی"
    >
      <ul class="flex items-center justify-start gap-6">
        <li
          v-for="item in navItems"
          :key="item.to"
          class="relative text-blue-900 transition-colors duration-200 hover:text-red-300 after:absolute after:-bottom-2 after:left-1/2 after:size-1.25 after:-translate-x-1/2 after:rounded-full after:bg-red-300 after:opacity-0 after:transition-colors after:duration-200 hover:after:opacity-100"
        >
          <NuxtLink
            :to="item.to"
            class="relative flex items-center gap-2"
            active-class="text-red-300 after:absolute after:-bottom-2 after:left-1/2 after:size-1.25 after:-translate-x-1/2 after:rounded-full after:bg-red-300"
          >
            <component
              :is="item.icon"
              class="w-4 h-4"
            />
            <span class="text-tiny">{{ item.label }}</span>
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <a
      href="tel:+982112345678"
      class="flex items-center gap-2 p-3 lg:h-10 outline outline-red-300 rounded-lg hover:cursor-pointer lg:bg-red-300 lg:outline-none lg:py-3 lg:px-6.5"
      aria-label="make call to support"
    >
      <p class="hidden text-gray-0 font-bold text-sm lg:block">تماس</p>

      <PhoneIcon class="w-4 h-4 text-red-300 lg:text-gray-0" />
    </a>
  </header>
</template>

<script setup lang="ts">
import HamburgerIcon from "~/components/icons/HamburgerIcon.vue";
import PhoneIcon from "~/components/icons/PhoneIcon.vue";

import { navItems } from "~/data/defaultLayout";
</script>
