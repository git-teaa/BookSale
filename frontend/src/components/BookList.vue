<template>
  <div class="row">
    <div class="col-sm-6 col-md-4 col-xl-3 mb-4" v-for="(book, index) in books" :key="book._id">
      <RouterLink :to="`/books/${book._id}`">
        <BookItem :book="book" />
      </RouterLink>
    </div>
  </div>
</template>

<script>
import BookItem from './BookItem.vue';

export default {
  name: "BookList",
  data(){
    return {
      
    }
  },
  components: {
    BookItem
  },
  props: {
    books: {
      type: Array,
      default: () => []
    }
  }
};
</script>

<style scoped></style>
