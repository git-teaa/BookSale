<template>
  <nav aria-label="Page navigation example">
    <ul class="pagination justify-content-end">
      <li class="page-item" :class="{'disabled' : currentPage === 1}">
        <a class="page-link" href="#" @click="goToPage(currentPage - 1)">Previous</a>
      </li>
      <li v-for="page in totalPages" :key="page" class="page-item" :class="{'active' : page === currentPage}" @click="goToPage(page)">
        <a class="page-link" href="#">{{ page }}</a>
      </li>
      <li class="page-item" :class="{'disabled' : currentPage === totalPages}">
        <a class="page-link" href="#" @click="goToPage(currentPage + 1)">Next</a>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: "Pagination",
  props: {
    currentPage: {
      type: Number,
      required: true
    },
    totalPages: {
      type: Number,
      required: true
    }
  },
  methods: {
    goToPage(page) {
      this.$emit("page-changed", page);
    }
  }
};
</script>

<style scoped></style>
