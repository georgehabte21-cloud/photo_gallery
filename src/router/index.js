import { createRouter, createWebHistory } from "vue-router";
import Weather from "../views/Weather.vue";
import Photo from "../views/Photo.vue";
import ImageDetail from "../views/ImageDetail.vue";
const routes = [
  {
    path: "/",
    component: Photo,
  },
  {
    path: "/weather",
    component: Weather,
  },
  {
    path: "/image",
    component: ImageDetail,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
