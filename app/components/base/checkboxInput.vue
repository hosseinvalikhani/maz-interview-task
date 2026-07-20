<template>
  <div class="flex items-center justify-between">
    <input
      type="checkbox"
      :id="uniqueId"
      :value="name"
      v-model="modelValue"
      class="sr-only"
    />
    <label
      :for="uniqueId"
      class="group h-5 font-medium flex items-center gap-2 cursor-pointer"
    >
      <TickCheckboxIcon
        v-if="isChecked"
        class="w-4 h-4 text-red-300"
      />
      <EmptySquareIcon
        v-else
        class="w-4 h-4 text-gray-200 group-hover:text-red-300"
      />
      <span
        class="text-xs font-medium select-none"
        :class="{
          'text-gray-800': isChecked,
          'text-gray-500 group-hover:text-gray-800': !isChecked,
        }"
        >{{ name }}</span
      >
    </label>

    <div
      class="flex items-center justify-center w-6 h-6 text-gray-0 text-xs rounded-md text-center"
      :class="{
        'bg-red-300': isChecked,
        'bg-gray-950 ': !isChecked,
      }"
    >
      <span>
        {{ count }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useId } from "vue";

import EmptySquareIcon from "../icons/EmptySquareIcon.vue";
import TickCheckboxIcon from "../icons/TickCheckboxIcon.vue";

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  count: {
    type: [Number, String],
    default: 0,
  },
});

const modelValue = defineModel<string[]>({ default: () => [] });

const uniqueId = useId();

const isChecked = computed(() => {
  return modelValue.value.includes(props.name);
});
</script>
