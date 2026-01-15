<template>
  <div class="add-book">
    <h1>Add New Book</h1>
    <form @submit.prevent="submitForm" class="book-form">
      <div class="form-group">
        <label for="title">Title:</label>
        <!-- Two-way binding -->
        <input
          id="title"
          v-model="form.title"
          type="text"
          required
          placeholder="Enter book title"
        />
      </div>

      <div class="form-group">
        <label for="author">Author:</label>
        <!-- Two-way binding -->
        <input
          id="author"
          v-model="form.author"
          type="text"
          required
          placeholder="Enter author name"
        />
      </div>

      <div class="form-group">
        <label for="description">Description:</label>
        <!-- Two-way binding -->
        <textarea
          id="description"
          v-model="form.description"
          rows="4"
          placeholder="Enter book description"
        ></textarea>
      </div>

      <button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? "Adding..." : "Add Book" }}
      </button>
    </form>

    <div v-if="message" class="message success">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useBookStore } from "../stores/bookStore";

const store = useBookStore();
const router = useRouter();

// Reactive state for form
const form = reactive({
  title: "",
  author: "",
  description: "",
});

const isSubmitting = ref(false);
const message = ref("");

// Method
const submitForm = async () => {
  isSubmitting.value = true;
  await store.addBook({ ...form });
  isSubmitting.value = false;
  message.value = "Book added successfully!";

  // Redirect after short delay
  setTimeout(() => {
    router.push("/");
  }, 1000);
};
</script>

<style scoped>
.add-book {
  max-width: 600px;
  margin: 0 auto;
}
.book-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.form-group {
  display: flex;
  flex-direction: column;
  text-align: left;
}
label {
  margin-bottom: 5px;
  font-weight: bold;
}
input,
textarea {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
button {
  padding: 10px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}
button:disabled {
  background-color: #a0dbc1;
  cursor: not-allowed;
}
.message {
  margin-top: 15px;
  padding: 10px;
  background-color: #d4edda;
  color: #155724;
  border-radius: 4px;
}
</style>
