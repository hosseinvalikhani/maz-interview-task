<template>
  <div class="flex items-center gap-2 cursor-pointer w-fit group">
    <SelectedCircle
      v-if="modelValue === value"
      class="w-4 h-4 text-red-300 transition"
    />
    <EmptyCircle
      v-else
      class="w-4 h-4 text-gray-200 group-hover:text-red-300"
      @click="$emit('update:modelValue', value)"
    />
    <input
      type="radio"
      :id="uniqueId"
      :value="value"
      :checked="modelValue === value"
      @change="$emit('update:modelValue', value)"
      class="sr-only"
    />
    <label
      :for="uniqueId"
      class="text-sm font-medium cursor-pointer"
      :class="{
        'text-gray-800': modelValue === value,
        'text-gray-500 group-hover:text-gray-800': modelValue !== value,
      }"
    >
      {{ label }}
    </label>
  </div>
</template>

<script setup>
import { useId } from "vue";
import SelectedCircle from "../icons/SelectedCircle.vue";
import EmptyCircle from "../icons/EmptyCircle.vue";

const props = defineProps({
  modelValue: {
    type: [String],
    default: "",
  },
  value: {
    type: [String],
    required: true,
  },
  label: {
    type: String,
    default: "label",
  },
});

defineEmits(["update:modelValue"]);

const uniqueId = useId();
</script>
