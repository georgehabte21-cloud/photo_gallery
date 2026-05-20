<script setup>
const prop = defineProps({
  show: Boolean,
  images: Array,
  currentindex: Number,
});
const emit = defineEmits(["next", "prev", "close"]);
</script>
<template>
  <div
    v-if="prop.show"
    class="fixed inset-0 flex justify-center items-center bg-black/80"
  >
    <button
      @click="emit('close')"
      class="absolute right-5 top-5 text-2xl text-white hover:opacity-100 transition-opacity duration-500"
    >
      ✖
    </button>
    <img
      :src="`${prop.images[prop.currentindex]?.image}`"
      class="max-w-[80%] max-h-[80%] transition duration-300 hover:scale-105 rounded-lg cursor-pointer"
    />
    <button class="absolute text-2xl left-5" @click="emit('prev')">⬅</button>
    <button class="absolute right-5 text-2xl" @click="emit('next')">➡</button>
  </div>
</template>
