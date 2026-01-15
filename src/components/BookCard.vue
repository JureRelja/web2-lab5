<template>
  <div class="book-card" :class="{ read: book.isRead }">
    <h3>{{ book.title }}</h3>
    <p>by {{ book.author }}</p>
    <div class="actions">
      <!-- Emitiranje eventa -->
      <button @click="$emit('toggle-read', book.id)">
        {{ book.isRead ? "Mark as Unread" : "Mark as Read" }}
      </button>
      <router-link :to="{ name: 'book-detail', params: { id: book.id } }">
        Details
      </router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({
  book: {
    type: Object,
    required: true,
  },
});

defineEmits(["toggle-read"]);
</script>

<style scoped>
/* Scoped style - applied only to this component */
.book-card {
  border: 1px solid #ccc;
  padding: 1rem;
  margin: 0.5rem 0;
  border-radius: 8px;
  background-color: #f9f9f9;
  transition: transform 0.2s;
}

.book-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.book-card.read {
  border-left: 5px solid #42b983;
}

h3 {
  margin-top: 0;
  color: #2c3e50;
}

.actions {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
}

button {
  background-color: #2c3e50;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #3e5871;
}

a {
  color: #42b983;
  text-decoration: none;
  align-self: center;
}
</style>
