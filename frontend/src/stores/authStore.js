import axios from "axios";
import { defineStore } from "pinia";

export const useAuthStore = defineStore("authStore", {
  state: () => ({
    user: null,
  }),
  getters: {
    isLoggedIn: (state) => {
      return !!state.user;
    },
  },
  actions: {
    async register(newUserData) {
      this.isLoading = true;
      try {
        const response = await axios.post("http://localhost:3000/api/v1/auth/register", newUserData);
        return response.data.user;
      } catch (error) {
        throw error.response;
      }
    },
    async login(userData) {
      this.isLoading = true;
      try {
        const response = await axios.post("http://localhost:3000/api/v1/auth/login", userData);

        const token = response.data.token;

        if (response.status === 200) {
          this.user = response.data.user;
          localStorage.setItem("user", JSON.stringify(response.data));
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
      } catch (err) {
        throw err.response.data;
      }
    },
    logout() {
      this.user = null;
      localStorage.removeItem("user");
      location.reload();
    }
  },
});
// https://youtu.be/rMjm9Pg_T3g?list=PL-Hkw4CrSVq-YPIgQtuLS3Lx1S-z9Sy_S&t=1139