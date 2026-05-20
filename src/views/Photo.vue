<script setup>
import { useGalleryStore } from "../stores/Gallery";
import Gallery from "../components/Gallery.vue";
import Modal from "../components/Modal.vue";
import { onMounted, onUnmounted } from "vue";
const store = useGalleryStore();
onMounted(() => {
  store.load();
});
function handleKeydown(event) {
  if (!store.showmodal) return;
  if (event.key === "ArrowRight") {
    store.nextphoto();
  }

  if (event.key === "ArrowLeft") {
    store.previmage();
  }

  if (event.key === "Escape") {
    store.showmodal = false;
  }
}
onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});
onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
});

function handleUpload(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    store.images.push({
      image: reader.result,
      isfavorites: false,
      id: Date.now(),
    });
    store.save();
  };
  reader.readAsDataURL(file);
}
</script>
<template>
  <div class="min-h-screen bg-gray-400">
    <div class="py-5 flex justify-center text-3xl">
      <h1
        class="py-2 my-2 text-5xl font-semibold text-violet-900 animate-pulse"
      >
        Photo Pages
      </h1>
    </div>
    <div class="m-2 flex">
      <input
        type="file"
        @change="handleUpload"
        accept="image/*"
        class="mr-3 rounded border border-gray-300"
      />

      <input
        type="search"
        placeholder="Search..."
        v-model="store.search"
        class="ml-2 py-1 px-2 rounded-lg"
      />
    </div>
    <div
      class="my-2 py-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 m-2"
    >
      <Gallery
        v-for="(img, index) in store.Searchimage"
        :key="img.id"
        :image="img"
        :index="index"
        @imgo="store.openmodal($event)"
        @delete="store.deleteimage"
        @favor="store.togglefavorites"
      />
    </div>
    <Modal
      :images="store.images"
      :currentindex="store.currentindex"
      :show="store.showmodal"
      @next="store.nextphoto"
      @prev="store.previmage"
      @close="store.showmodal = false"
    />
    <!-- <div
      v-if="showmodal"
      class="fixed inset-0 flex justify-center items-center bg-black/80"
    >
      <button
        @click="showmodal = false"
        class="absolute right-5 top-5 text-2xl text-white hover:opacity-100 transition-opacity duration-500"
      >
        ✖
      </button>
      <img
        :src="`${images[currentindex].image}`"
        class="max-w-[80%] max-h-[80%] transition duration-300 hover:scale-105 rounded-lg cursor-pointer"
      />
      <button class="absolute text-2xl left-5" @click="previmage">⬅</button>
      <button class="absolute right-5 text-2xl" @click="nextphoto">➡</button>
    </div> -->
  </div>
</template>
