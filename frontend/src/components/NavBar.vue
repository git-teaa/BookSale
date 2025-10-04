<template>
  <nav class="navbar navbar-expand-md custom-nav">
    <div class="container">
      <RouterLink to="/" class="navbar-brand">Bostorek</RouterLink>
      <ul class="navbar-nav">
        <li class="nav-item">
          <RouterLink to="/" class="nav-link">Home</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink to="/books" class="nav-link">Books</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink to="/contact" class="nav-link">Contact Us</RouterLink>
        </li>
        <li class="nav-item" v-if="isLoggedIn">
          <RouterLink to="/dashboard" class="nav-link">Dashboard</RouterLink>
        </li>
        <li class="nav-item" v-if="!isLoggedIn">
          <RouterLink to="/login" class="nav-link">Login</RouterLink>
        </li>
        <li class="nav-item" v-if="!isLoggedIn">
          <RouterLink to="/register" class="nav-link">Register</RouterLink>
        </li>
        <li class="nav-item" v-if="isLoggedIn">
          <button class="nav-link" @click="logoutUser">Logout</button>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script>
import { useAuthStore } from '@/stores/authStore';
import { mapState, mapActions } from 'pinia';
export default {
  name: "NavBar",
  computed: {
    ...mapState(useAuthStore, ["isLoggedIn"])
  },
  methods: {
    ...mapActions(useAuthStore, ["logout"]),
    logoutUser() {
      const isExit = confirm("Are you sure you want to exit");
      if(isExit) {
        this.logout();
        this.$router.push("/");
      }
    }
  }
};
</script>

<style scoped>
  .custom-nav{
    background-color: var(--primary-color);
    padding: 15px 0;
  }

  .navbar-brand{
    padding: 0;
    margin: 0;
    color: #FFFFFF;
    font-size: 24px;
    font-weight: bold;
  }

  .nav-link{
    padding: 10px 15px !important;
    color: #FFFFFF;
    text-align: center;
  }

  .nav-link:hover, .active-link {
    color: var(--secondary-color);
  }
</style>
