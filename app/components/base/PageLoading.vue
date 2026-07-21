<template>
  <div class="min-h-screen flex flex-col items-center justify-center">
    <Transition
      enter-active-class="transition-opacity duration-300"
      leave-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div class="flex flex-col items-center justify-center gap-4">
        <CircleLoadingIcon
          class="w-12 h-12 animate-[spin_3s_linear_infinite]"
        />
        <p>در حال دریافت اطلاعات ...</p>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import CircleLoadingIcon from "../icons/CircleLoadingIcon.vue";
</script>
