import axios from "axios";
import { defineStore } from "pinia";
import { useRatingStore } from "./ratingStore";

export const useBookStore = defineStore("bookStore", {
  state: () => ({
    books: [],
    userUploadedBooks: [],
    animals: [
      "bear",
      "bizon",
      "cat",
      "deve",
      "eagle",
      "elephant",
      "hawk",
      "horse",
      "kuzu",
      "lion",
      "rooster",
      "tiger",
      "wolf",
      "deer",
      "dog",
      "giraffe",
      "fox",
      "zebra",
      "tortoise",
      "goat",
      "penguin",
      "cow"
    ],
    isLoading: false,
  }),
  getters: {
    selectedBook(state) {
      return (id) => state.books.find((book) => book._id === id);
    },
    latestFourBooks: (state) => {
      return state.books.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0,4);
    },
    bestRatingsFourBooks: (state) => {
      const sortedBooks = state.books.sort((a,b) => {
        const avgRatingA = a.ratings.reduce((sum, rating) => sum + rating.rate, 0) / (a.ratings.length || 1);
        const avgRatingB = b.ratings.reduce((sum, rating) => sum + rating.rate, 0) / (b.ratings.length || 1);

        return avgRatingB - avgRatingA;
      });

      return sortedBooks.slice(0,4);
    }
  },
  actions: {
    async fetchBooks() {
      this.isLoading = true;
      try {
        const response = await axios.get("http://localhost:3000/api/v1/books");
        this.books = response.data.books;
        for (let i = 0; i < this.books.length; i++) {
          let element = this.books[i];
          // element.imageAnimal = this.animals[i];
          element.imageAnimal = `/src/assets/images/${this.animals[i]}.jpg`;
          // ./src/assets/images/${book.imageAnimal}.jpg
        }

        await this.fetchRatingsForBooks();
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        this.isLoading = false;
      }
    },
    async addNewBook(newBook) {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/v1/books",
          newBook
        );
        this.books.push(response.data.book);
        this.fetchRatingsForBooks();
      } catch (error) {
        throw error.response.data;
      }
    },
    async fetchBooksByUploader() {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/v1/books/uploader"
        );
        this.userUploadedBooks = response.data;
        for (let i = 0; i < this.books.length; i++) {
          let element = this.books[i];
          // element.imageAnimal = this.animals[i];
          element.imageAnimal = `/src/assets/images/${this.animals[i]}.jpg`;
          // ./src/assets/images/${book.imageAnimal}.jpg
        }
      } catch (error) {
        console.error("Error at uploaded user books:", error);
      }
    },
    async deleteTheBook(bookId) {
      try {
        await axios.delete(`http://localhost:3000/api/v1/books/${bookId}`);

        this.books.filter((book) => book._id !== bookId);
      } catch (error) {
        throw error.response.data;
      }
    },
    async editTheBook(bookId, bookData) {
      try {
        const response = await axios.put(
          `http://localhost:3000/api/v1/books/${bookId}`,
          bookData
        );

        const updatedBookData = response.data.book;

        const bookIndex = this.books.findIndex((book) => book._id === bookId);
        if (bookIndex !== -1) {
          this.books.splice(bookIndex, 1, updatedBookData);
        }
      } catch (error) {
        throw error.response.data;
      }
    },
    async fetchRatingsForBooks() {
      const ratingStore = useRatingStore();

      await Promise.all(
        this.books.map(async (book) => {
          try {
            await ratingStore.fetchRatingsForBook(book._id);

            book.ratings = ratingStore.ratingsForBook;
          } catch (error) {
            console.error('Error at fetchigRatingsForBook', error);
          }
        })
      );
    },
  },
});


// https://youtu.be/mxo9tgn_cak?list=PL-Hkw4CrSVq-YPIgQtuLS3Lx1S-z9Sy_S&t=755