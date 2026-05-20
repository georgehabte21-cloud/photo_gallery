import { defineStore } from "pinia";
import { ref, computed } from "vue";
export const useGalleryStore = defineStore("gallery", () => {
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
  function save() {
    localStorage.setItem("images", JSON.stringify(images.value));
  }
  function load() {
    const save = localStorage.getItem("images");
    if (save) {
      images.value = JSON.parse(save);
    }
  }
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

  function deleteimage(index) {
    images.value.splice(index, 1);
    save();
  }

  function togglefavorites(index) {
    images.value[index].isfavorites = !images.value[index].isfavorites;
    save();
  }
  const favorites = computed(() => {
    return images.value.filter((img) => img.isfavorites).length;
  });
  const Searchimage = computed(() => {
    return images.value.filter((img) =>
      img.image.toLowerCase().includes(search.value.toLowerCase()),
    );
  });
  return {
    showmodal,
    images,
    currentindex,
    search,
    load,
    nextphoto,
    previmage,
    openmodal,
    togglefavorites,
    deleteimage,
    save,

    Searchimage,
    favorites,
  };
});
