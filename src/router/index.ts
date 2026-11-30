import { createRouter, createWebHistory } from "vue-router";
import ProductListView from "@/views/ProductListView.vue";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Home', component: HomeView },
    { path: '/shop', name: 'Shop', component: ProductListView },
  ],
});

export default router;
