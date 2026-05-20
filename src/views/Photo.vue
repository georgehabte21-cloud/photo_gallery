<script setup>
import Gallery from "../components/Gallery.vue";
import Modal from "../components/Modal.vue";
import { onMounted, ref, onUnmounted, computed } from "vue";
const showmodal = ref(false);
const currentindex = ref(0);
const search = ref("");
const images = ref([
  { id: 1, image: "image1.jpg", isfavorites: false },
  { id: 2, image: "image2.jpg", isfavorites: false },
  { id: 3, image: "image3.jpg", isfavorites: false },
  { id: 4, image: "image4.jpg", isfavorites: false },
  { id: 5, image: "image6.jpg", isfavorites: false },
  { id: 6, image: "image6.jpg", isfavorites: false },
  { id: 7, image: "image7.jpg", isfavorites: false },
]);
function nextphoto() {
  if (currentindex.value < images.value.length - 1) {
    currentindex.value++;
  } else {
    currentindex.value = 0;
  }
}
function previmage() {
  if (currentindex.value > 0) {
    currentindex.value--;
  } else {
    currentindex.value = images.value.length - 1;
  }
}
function openmodal(index) {
  currentindex.value = index;
  showmodal.value = true;
}
function handleKeydown(event) {
  if (!showmodal.value) return;
  if (event.key === "ArrowRight") {
    nextphoto();
  }

  if (event.key === "ArrowLeft") {
    previmage();
  }

  if (event.key === "Escape") {
    showmodal.value = false;
  }
}
onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});
onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
});
function deleteimage(index) {
  images.value.splice(index, 1);
}
function handleUpload(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    images.value.push({
      image: reader.result,
      isfavorites: false,
    });
  };
  reader.readAsDataURL(file);
}
function togglefavorites(index) {
  images.value[index].isfavorites = !images.value[index].isfavorites;
}
const favorites = computed(() => {
  return images.value.filter((img) => img.isfavorites).length;
});
const Searchimage = computed(() => {
  return images.value.filter((img) =>
    img.image.toLowerCase().includes(search.value.toLowerCase()),
  );
});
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
        v-model="search"
        class="ml-2 py-1 px-2 rounded-lg"
      />
    </div>
    <div
      class="my-2 py-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 m-2"
    >
      <Gallery
        v-for="(img, index) in Searchimage"
        :key="img.id"
        :image="img"
        :index="index"
        @imgo="openmodal($event)"
        @delete="deleteimage"
        @favor="togglefavorites"
      />
    </div>
    <Modal
      :images="Searchimage"
      :currentindex="currentindex"
      :show="showmodal"
      @next="nextphoto"
      @prev="previmage"
      @close="showmodal = false"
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
