import type { NavItem, FooterItem, FooterSection } from "~/types/layout";

import ProductListIcon from "~/components/icons/ProductListIcon.vue";
import ConsultingIcon from "~/components/icons/ConsultingIcon.vue";
import MessageQuestionIcon from "~/components/icons/MessageQuestionIcon.vue";
import PhoneCallIcon from "~/components/icons/PhoneCallIcon.vue";
import TelegramIcon from "~/components/icons/TelegramIcon.vue";
import YoutubeIcon from "~/components/icons/YoutubeIcon.vue";
import TwitterIcon from "~/components/icons/TwitterIcon.vue";
import InstagramIcon from "~/components/icons/InstagramIcon.vue";
import LinkedinIcon from "~/components/icons/LinkedinIcon.vue";

export const navItems: NavItem[] = [
  { label: "لیست محصولات", to: "/products", icon: ProductListIcon },
  { label: "دریافت مشاوره", to: "/consulting", icon: ConsultingIcon },
  { label: "سوالات متداول", to: "/faq", icon: MessageQuestionIcon },
  { label: "تماس با ما", to: "/contact", icon: PhoneCallIcon },
];

export const footerSections: FooterSection[] = [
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
        type: "external",
      },
      {
        label: "اینستاگرام",
        href: "https://instagram.com/yourpage",
        icon: InstagramIcon,
        type: "external",
      },
      {
        label: "لینکدین",
        href: "https://linkedin.com/company/yourpage",
        icon: LinkedinIcon,
        type: "external",
      },
    ],
  },
];

export const socialMediaLinks: FooterItem[] = [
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
