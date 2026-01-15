import { defineStore } from "pinia";

export const useBookStore = defineStore("book", {
  state: () => ({
    books: [],
    loading: false,
  }),
  getters: {
    getBookById: (state) => (id) => {
      return state.books.find((book) => book.id === id);
    },
    totalRead: (state) => state.books.filter((b) => b.isRead).length,
  },
  actions: {
    // Asinkroni dohvat podataka s 'backend-a' (mock)
    async fetchBooks() {
      if (this.books.length > 0) return; // cache simulacija

      this.loading = true;
      // Simulacija mrežnog poziva
      await new Promise((resolve) => setTimeout(resolve, 800));

      this.books = [
        {
          id: 1,
          title: "The Great Gatsby",
          author: "F. Scott Fitzgerald",
          isRead: true,
          description: "Classic novel of the Jazz Age.",
        },
        {
          id: 2,
          title: "To Kill a Mockingbird",
          author: "Harper Lee",
          isRead: false,
          description:
            "A novel about the serious issues of rape and racial inequality.",
        },
        {
          id: 3,
          title: "1984",
          author: "George Orwell",
          isRead: true,
          description:
            "Dystopian social science fiction novel and cautionary tale.",
        },
      ];
      this.loading = false;
    },

    // Asinkroni upis (mock)
    async addBook(book) {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newBook = {
        ...book,
        id: Date.now(), // simple id generation
        isRead: false,
      };
      this.books.push(newBook);
    },

    toggleReadStatus(id) {
      const book = this.books.find((b) => b.id === id);
      if (book) {
        book.isRead = !book.isRead;
      }
    },
  },
});
