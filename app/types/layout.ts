import type { Component } from "vue";

export interface NavItem {
  label: string;
  to: string;
  icon: Component;
}

export interface FooterItem {
  label: string;
  href: string;
  type?: "internal" | "external";
  icon?: Component;
}

export interface FooterSection {
  title: string;
  type: "links" | "social";
  items: FooterItem[];
}
