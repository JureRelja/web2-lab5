import { createRouter, createWebHistory } from "vue-router";
import BookList from "../views/BookList.vue";
import NotFound from "../views/NotFound.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: BookList,
    },
    {
      path: "/add",
      name: "add-book",
      // Lazy loading (asinkrono učitavanje dijela aplikacije)
      component: () => import("../views/AddBook.vue"),
    },
    {
      path: "/books/:id",
      name: "book-detail",
      // Lazy loading
      component: () => import("../views/BookDetail.vue"),
      props: true, // Pass route params as props
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: NotFound,
    },
  ],
});

export default router;
