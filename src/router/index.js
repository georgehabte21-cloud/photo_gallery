import { createRouter, createWebHistory } from "vue-router";
import Photo from "../views/Photo.vue";
const routes = [
  {
    path: "/",
    component: Photo,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
