<template>
  <div class="card border-0 shadow position-relative">
    <div v-if="!book.imageAnimal" class="d-flex justify-content-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
    <img v-else :src="book.imageAnimal" class="card-img-top img-fluid w-100" />
    <div class="card-body text-center">
      <h3>{{ book.author }}</h3>
      <h5>{{ book.title }}</h5>
      <p class="card-text">
        {{ truncatedText }}
      </p>
      <div class="d-flex justify-content-between align-items-center">
        <a href="#" class="card-link">Read More</a>
        <p style="background-color: var(--primary-color); color: white" class="py-1 px-2 text-white badge mb-0">
          {{ book.createdAt.slice(0,10).split('-').reverse().join('-') }}
        </p>
      </div>
    </div>
    <span
      class="position-absolute top-0 start-100 translate-middle p-2 text-light rounded-circle border border-2 border-light custom-center"
      :class="ratingBadgeClass">
      {{ ratingAvg.rateAvg }}
    </span>
  </div>
</template>

<script>
export default {
  name: "BookItem",
  data() {
    return {

    }
  },
  props: {
    book: {
      type: Object,
      default: () => { }
    },
    animal: {
      type: String,
      default: ""
    }
  },
  computed: {
    ratingBadgeClass() {
      console.log('this.book', this.book);
      if (this.ratingAvg.rateAvg > 7 || this.ratingAvg.rateAvg === '--') {
        return "bg-success";
      } else if (this.ratingAvg.rateAvg > 4) {
        return "bg-warning";
      } else {
        return "bg-danger";
      }
    },
    truncatedText() {
      if (this.book.description.length > 80) {
        return this.book.description.slice(0, 50) + '...';
      }

      return this.book.description;
    },
    ratingAvg() {
      if (this.book.ratings.length > 0) {
        const totalRating = this.book.ratings.reduce((sum, rating) => sum + rating.rate, 0);

        return {
          rateCount: this.book.ratings.length,
          rateAvg: (totalRating / this.book.ratings.length).toFixed(1)
        }
      } else {
        return {
          rateCount: 0,
          rateAvg: '--'
        }
      }
    }
  }
};
</script>

<style scoped>
.card-text {
  min-height: 70px;
}

.card-img-top {
  object-fit: cover;
  height: 250px;
}

.custom-center {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
