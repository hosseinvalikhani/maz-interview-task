<template>
  <div class="min-h-screen flex flex-col bg-blue-50">
    <header
      class="sticky top-0 flex justify-between h-18 z-50 bg-gray-0 p-4 rounded-t-lg rounded-b-2xl shadow-sm lg:justify-end lg:p-10 lg:h-30 lg:gap-24.75 lg:px-20 xl:gap-57.5 xl:px-41"
    >
      <button
        class="p-3 outline outline-red-300 rounded-lg hover:cursor-pointer lg:hidden"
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
import HamburgerIcon from "~/components/icons/HamburgerIcon.vue";
import PhoneIcon from "~/components/icons/PhoneIcon.vue";
import ProductListIcon from "~/components/icons/ProductListIcon.vue";
import ConsultingIcon from "~/components/icons/ConsultingIcon.vue";
import MessageQuestionIcon from "~/components/icons/MessageQuestionIcon.vue";
import PhoneCallIcon from "~/components/icons/PhoneCallIcon.vue";
import TelegramIcon from "~/components/icons/TelegramIcon.vue";
import YoutubeIcon from "~/components/icons/YoutubeIcon.vue";
import TwitterIcon from "~/components/icons/TwitterIcon.vue";
import InstagramIcon from "~/components/InstagramIcon.vue";
import LinkedinIcon from "~/components/icons/LinkedinIcon.vue";

interface NavItem {
  label: string;
  to: string;
  icon: Component;
}

interface FooterItem {
  label: string;
  href: string;
  type?: "internal" | "external";
  icon?: Component;
}

interface FooterSection {
  title: string;
  type: "links" | "social";
  items: FooterItem[];
}

const navItems: NavItem[] = [
  { label: "لیست محصولات", to: "/products", icon: ProductListIcon },
  { label: "دریافت مشاوره", to: "/consulting", icon: ConsultingIcon },
  { label: "سوالات متداول", to: "/faq", icon: MessageQuestionIcon },
  { label: "تماس با ما", to: "/contact", icon: PhoneCallIcon },
];

const footerSections: FooterSection[] = [
  {
    title: "دسترسی سریع",
    type: "links",
    items: [
      {
        label: "درباره ما",
        href: "/about",
        type: "internal",
      },
      {
        label: "بلاگ",
        href: "/blog",
        type: "internal",
      },
      {
        label: "تماس با ما",
        href: "/contact",
        type: "internal",
      },
      {
        label: "خدمات پس از فروش",
        href: "/after-sales",
        type: "internal",
      },
    ],
  },
  {
    title: "راهنمای سایت",
    type: "links",
    items: [
      {
        label: "قوانین و مقررات",
        href: "/terms",
        type: "internal",
      },
      {
        label: "دریافت مشاوره",
        href: "/consultation",
        type: "internal",
      },
      {
        label: "انتقادات و پیشنهادات",
        href: "/feedback",
        type: "internal",
      },
    ],
  },
  {
    title: "شبکه‌های اجتماعی",
    type: "social",
    items: [
      {
        label: "تلگرام",
        href: "https://t.me/yourpage",
        icon: TelegramIcon,
        type: "internal",
      },
      {
        label: "اینستاگرام",
        href: "https://instagram.com/yourpage",
        icon: InstagramIcon,
        type: "internal",
      },
      {
        label: "لینکدین",
        href: "https://linkedin.com/company/yourpage",
        icon: LinkedinIcon,
        type: "internal",
      },
    ],
  },
];

const socialMediaLinks: FooterItem[] = [
  {
    label: "Telegram",
    href: "https://t.me/yourpage",
    icon: TelegramIcon,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/yourpage",
    icon: InstagramIcon,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/yourpage",
    icon: TwitterIcon,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@yourpage",
    icon: YoutubeIcon,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/yourpage",
    icon: LinkedinIcon,
  },
];
</script>
