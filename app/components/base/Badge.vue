<template>
  <div
    class="flex items-center justify-center gap-2.5 p-2 bg-red-50 rounded-2xl cursor-pointer"
    @click="$emit('remove')"
  >
    <component
      :is="icon"
      class="w-4 h-4 text-blue-900"
    />
    <span class="text-xs font-medium text-blue-900 max-w-25 truncate">{{
      title
    }}</span>
    <CloseIcon class="w-4 h-4 text-blue-900" />
  </div>
</template>

<script setup lang="ts">
import type { Component } from "vue";

import CloseIcon from "../icons/CloseIcon.vue";

const props = defineProps<{
  icon?: Component;
  title?: string;
}>();

defineEmits<{
  (e: "remove"): void;
}>();
</script>
