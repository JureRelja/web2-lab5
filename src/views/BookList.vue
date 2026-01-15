<template>
  <div class="book-list">
    <h1>My Reading List</h1>

    <div class="stats">
      <p>Books Read: {{ store.totalRead }} / {{ store.books.length }}</p>
    </div>

    <!-- Interpolation / One-way binding -->
    <div v-if="store.loading" class="loading">Loading books...</div>

    <div v-else-if="store.books.length === 0" class="empty">
      No books found. <router-link to="/add">Add one!</router-link>
    </div>

    <div v-else class="books-container">
      <!-- Komponenta bez stanja koja prima parametre -->
      <BookCard
        v-for="book in store.books"
        :key="book.id"
        :book="book"
        @toggle-read="handleToggleRead"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useBookStore } from "../stores/bookStore";
import BookCard from "../components/BookCard.vue";

const store = useBookStore();

// Lifecycle hook
onMounted(() => {
  store.fetchBooks();
});

// Method handling event from child
const handleToggleRead = (id) => {
  store.toggleReadStatus(id);
};
</script>

<style>
.book-list {
  max-width: 800px;
  margin: 0 auto;
}
.stats {
  background: #eef;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
  font-weight: bold;
}
</style>
