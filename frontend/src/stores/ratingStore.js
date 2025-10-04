import axios from "axios";
import { defineStore } from "pinia";

export const useRatingStore = defineStore("ratingStore", {
  state: () => ({
    ratings: [],
    ratingsForBook: [],
  }),
  actions: {
    async addNewRate(newRate) {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/v1/ratings",
          newRate
        );

        this.ratings.push(response.data.rating);
      } catch (error) {
        throw error
      }
    },
    async fetchRatingsForBook(bookId) {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/v1/ratings/book/${bookId}`
        );

        this.ratingsForBook = response.data.ratings;
      } catch (error) {
        throw error
      }
    },
  },
});
