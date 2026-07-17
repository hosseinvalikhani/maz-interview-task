<template>
  <div class="min-h-screen flex flex-col bg-blue-50">
    <Header />

    <main class="flex-1 px-4 lg:px-20 xl:px-41">
      <slot />
    </main>

    <footer>
      <div
        class="flex flex-wrap px-9 bg-gray-0 shadow-top z-50 lg:justify-between lg:px-20 xl:px-41"
      >
        <p class="hidden text-tiny font-medium text-gray-700 mt-44.75 lg:block">
          هفت روز هفته از ۸ صبح تا ۱۲ شب پاسخگو هستیم
        </p>
        <section
          class="flex flex-1 flex-wrap pt-39.75 pb-11 gap-8 lg:items-start lg:justify-end lg:pt-10 lg:pb-14 lg:gap-20"
        >
          <nav
            v-for="section in footerSections"
            :key="section.title"
            class="shrink-0"
          >
            <h2 class="text-xl font-bold text-gray-900">{{ section.title }}</h2>

            <ul
              class="mt-6"
              :class="{
                'space-y-4': section.type === 'social',
                'space-y-3': section.type !== 'social',
              }"
            >
              <li
                v-for="item in section.items"
                :key="item.label"
                class="text-gray-800 font-medium text-tiny transition-colors duration-200 hover:text-red-300"
              >
                <NuxtLink
                  v-if="item.href.startsWith('/')"
                  :to="item.href"
                >
                  {{ item.label }}
                </NuxtLink>

                <a
                  v-else
                  :href="item.href"
                  target="_blank"
                  class="flex items-center group gap-3 text-gray-800 font-medium text-tiny transition-colors duration-200 hover:text-red-300"
                >
                  <component
                    v-if="item.icon"
                    :is="item.icon"
                    class="w-6 h-6 text-gray-500 transition-colors duration-200 group-hover:text-red-300"
                  />
                  <span> {{ item.label }} </span>
                </a>
              </li>
            </ul>
          </nav>
        </section>
      </div>

      <div
        class="relative bg-gray-15 px-5 pt-7.25 pb-10.25 lg:px-20 lg:py-7.5 xl:px-40 xl:pt-10 xl:pb-6"
      >
        <div>
          <p
            class="text-tiny font-normal text-gray-700 text-center max-w-80 mx-auto lg:font-bold xl:font-normal"
          >
            تمامی حقوق مادی و معنوی این وبسایت متعلق به می‌باشد و هر گونه کپی
            برداری پیگرد قانونی دارد.
          </p>
          <ul class="flex items-center justify-center gap-4 my-4">
            <li
              v-for="item in socialMediaLinks"
              :key="item.label"
            >
              <a
                target="_blank"
                :href="item.href"
                :aria-label="item.label"
              >
                <component
                  :is="item.icon"
                  class="w-6.25 h-6.25 text-red-200 hover:text-red-300"
                />
              </a>
            </li>
          </ul>
        </div>

        <div
          class="static flex items-center justify-center gap-4 mt-4 lg:absolute lg:mt-0 lg:left-20 lg:top-9 xl:left-40"
        >
          <a
            target="_blank"
            href="#"
            class="w-18 h-18 p-2 bg-gray-0 rounded-md"
            rel="noopener noreferrer"
          >
            <img
              src="/image/sabt.png"
              alt="سامانه ثبت"
            />
          </a>

          <a
            target="_blank"
            href="#"
            class="w-18 h-18 p-2 bg-gray-0 rounded-md"
            rel="noopener noreferrer"
          >
            <img
              src="/image/enamad.png"
              alt="نماد اعتماد الکترونیکی"
            />
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
<script setup lang="ts">
import { footerSections, socialMediaLinks } from "~/data/defaultLayout";
</script>
