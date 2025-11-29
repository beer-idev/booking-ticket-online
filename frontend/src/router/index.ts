import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import Home from "../pages/Home.vue";
import Admin from "../pages/Admin.vue";
import MapViewPage from "../pages/MapViewPage.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", name: "Home", component: Home },
  { path: "/admin", name: "Admin", component: Admin },
  { path: "/map", name: "Map", component: MapViewPage }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;


