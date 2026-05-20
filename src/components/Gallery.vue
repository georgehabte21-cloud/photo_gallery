<script setup>
import { ref } from "vue";
const props = defineProps({ image: Object, index: Number });
const emit = defineEmits(["imgo", "delete", "favor"]);
</script>
<template>
  <div class="flex flex-col">
    <img
      :src="image.image.startsWith('data:') ? image.image : `/${image.image}`"
      class="w-64 h-64 object-cover rounded-lg cursor-pointer transition duration-500"
      @click="emit('imgo', index)"
    />
    <div class="mt-2">
      <button
        @click="emit('delete', index)"
        class="m-1 bg-red-400 p-1 rounded font-semibold hover:-translate-x-1"
      >
        Delete
      </button>
      <button @click="emit('favor', index)" class="m-1 p-1">
        {{ image.isfavorites ? "💖" : "🤍" }}
      </button>
    </div>
  </div>
</template>
