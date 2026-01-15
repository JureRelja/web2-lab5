<template>
  <div class="book-detail" v-if="book">
    <h1>{{ book.title }}</h1>
    <h3 class="author">by {{ book.author }}</h3>

    <div class="status-badge" :class="{ read: book.isRead }">
      <!-- Computed value usage -->
      {{ statusText }}
    </div>

    <div class="description">
      <h4>Description</h4>
      <p>{{ book.description || "No description available." }}</p>
    </div>

    <div class="actions">
      <button @click="router.back()">Go Back</button>
      <button @click="toggleRead" class="secondary">
        Mark as {{ book.isRead ? "Unread" : "Read" }}
      </button>
    </div>
  </div>
  <div v-else class="not-found">
    <h2>Book not found (ID: {{ id }})</h2>
    <router-link to="/">Return to Home</router-link>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useBookStore } from "../stores/bookStore";

const props = defineProps({
  id: String,
});

const store = useBookStore();
const router = useRouter();
// We can use route params from props due to router config props: true

// Computed property finding the book from store
const book = computed(() => {
  // ID from url is string, book id is number
  return store.getBookById(Number(props.id));
});

// Computed property for display
const statusText = computed(() => {
  return book.value?.isRead ? "Completed" : "Reading / To Read";
});

// Method
const toggleRead = () => {
  if (book.value) {
    store.toggleReadStatus(book.value.id);
  }
};

// Lifecycle hook to ensure data is loaded if user navigates directly here
onMounted(() => {
  if (store.books.length === 0) {
    store.fetchBooks();
  }
});
</script>

<style scoped>
.book-detail {
  max-width: 800px;
  margin: 0 auto;
  text-align: left;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
.author {
  color: #666;
  font-style: italic;
}
.status-badge {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 15px;
  background-color: #f0ad4e;
  color: white;
  font-size: 0.9em;
  margin-bottom: 20px;
}
.status-badge.read {
  background-color: #5cb85c;
}
.description {
  margin: 20px 0;
  line-height: 1.6;
}
.actions {
  margin-top: 30px;
  display: flex;
  gap: 10px;
}
button {
  padding: 8px 16px;
  cursor: pointer;
  background-color: #2c3e50;
  color: white;
  border: none;
  border-radius: 4px;
}
button.secondary {
  background-color: white;
  color: #2c3e50;
  border: 1px solid #2c3e50;
}
</style>
