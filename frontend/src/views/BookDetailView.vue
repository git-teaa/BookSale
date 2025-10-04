<template>
  <div class="container">
    <SectionHeader :title="book.title" :text="book.author" />
    <div class="d-flex">
      <font-awesome-icon icon="arrow-left" size="xl" class="mb-2" style="cursor: pointer; color: var(--secondary-color)"
        @click="goToBackBooks" />
    </div>
    <div class="row">
      <div class="col-md-6">
        <div class="image-box">
          <img class="img-fluid" :src="book.imageAnimal" />
        </div>
      </div>
      <div class="col-md-6">
        <div class="d-flex flex-column h-100 justify-content-between">
          <div class="mb-3">
            <p>
              {{ book.description }}
            </p>
          </div>
          <div class="d-flex flex-column">
            <div class="row border-bottom pb-2">
              <div class="col-lg-6"><strong>Page</strong></div>
              <div class="col-lg-6">{{ book.pageNumber }}</div>
            </div>
            <div class="row border-bottom pb-2">
              <div class="col-lg-6"><strong>Rating</strong></div>
              <div class="col-lg-6">{{ avarageRating.rateAvg }} - ({{ avarageRating.rateCount }} rates)</div>
            </div>
            <div class="row border-bottom pb-2">
              <div class="col-lg-6"><strong>Upload Date</strong></div>
              <div class="col-lg-6">{{ book.updatedAt.slice(0, 10).split('-').reverse().join('-') }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row mt-3">
      <div class="col-md-6">
        <div class="box">
          <div v-if="isLoggedIn">
            <div v-if="!isUserAlreadyRated">
              <h3 style="color: var(--primary-color)">Rate The Book</h3>
              <form @submit.prevent="addRate">
                <!-- Rating Input -->
                <div class="mb-3">
                  <input type="number" step="0.1" id="rating" class="form-control w-50" min="1" max="10"
                    placeholder="Rate (1-10)" required v-model="userRate" />
                </div>

                <!-- Submit Button -->
                <button type="submit" class="btn btn-primary">Rate</button>
              </form>
            </div>
            <div v-else>
              Your rate : {{ userRating }}
            </div>
          </div>
          <router-link v-else to="/login">
            <p style="color: var(--secondary-color);">Login to leave a rate for the book</p>
          </router-link>
        </div>
      </div>
    </div>
    <hr v-if="isLoggedIn" />
    <div class="row mt-3">
      <div class="col-md-12">
        <div class="box">
          <div v-if="isLoggedIn">
            <h3 style="color: var(--primary-color)">Comment The Book</h3>
            <form @submit.prevent="addComment()">
              <!-- Comment Text Area -->
              <div class="mb-3">
                <textarea id="comment" class="form-control" rows="4" placeholder="Enter your comment" required
                  v-model.trim="commentContent"></textarea>
              </div>

              <!-- Submit Button -->
              <button type="submit" class="btn btn-primary">Comment</button>
            </form>
          </div>
          <router-link v-else to="/login">
            <p style="color: var(--secondary-color);">Login to leave a comment</p>
          </router-link>
        </div>
      </div>
    </div>
    <hr />
    <div class="row my-3">
      <div class="col-md-12">
        <div class="box">
          <h3 style="color: var(--primary-color)">Comments</h3>
          <div>
            <div v-for="comment in commentsForBook" :key="comment._id" class="card mb-4">
              <div class="card-body">
                <p>
                  {{ comment.content }}
                </p>

                <div class="d-flex justify-content-between">
                  <div class="d-flex flex-row align-items-center">
                    <p class="small mb-0 ms-2">{{ comment.postedBy.username }}</p>
                  </div>
                  <div class="d-flex flex-row align-items-center" style="gap: 10px">
                    <div v-if="!user" class="d-flex flex-row align-items-center" style="gap: 10px">
                      <p class="small text-muted mb-0">Login for upvote!</p>
                      <font-awesome-icon :icon="['fas', 'thumbs-up']" style="color: var(--secondary-color);" />
                    </div>
                    <div class="d-flex flex-row align-items-center" style="gap: 10px; cursor: pointer;"
                      v-else-if="!comment.upvotes.includes(user._id) && comment.postedBy._id !== user._id"
                      @click="upvote(comment._id)">
                      <p class="small text-muted mb-0">Upvote?</p>
                      <font-awesome-icon :icon="['far', 'thumbs-up']" />
                    </div>
                    <div class="d-flex flex-row align-items-center" style="gap: 10px; cursor: pointer;"
                      v-else-if="comment.upvotes.includes(user._id) && comment.postedBy._id !== user._id"
                      @click="downvote(comment._id)">
                      <p class="small text-muted mb-0">Upvoted</p>
                      <font-awesome-icon :icon="['fas', 'thumbs-up']" style="color: var(--secondary-color);" />
                    </div>
                    <div v-else class="d-flex flex-row align-items-center">
                      <p class="small text-muted mb-0 me-2" style="gap: 10px;">You can't upvote for your comment</p>
                      <font-awesome-icon :icon="['fas', 'thumbs-up']" style="color: var(--secondary-color);" />
                    </div>
                    <p class="small text-muted mb-0">
                      {{ comment.upvotes.length }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SectionHeader from '@/components/SectionHeader.vue';
import { useBookStore } from '@/stores/bookStore.js';
import { useAuthStore } from '@/stores/authStore.js';
import { mapState, mapActions } from 'pinia';
import { useCommentStore } from '@/stores/commentStore.js';
import { useRatingStore } from '@/stores/ratingStore.js';
export default {
  name: 'BookDetailView',
  components: {
    SectionHeader,
  },
  data() {
    return {
      book: null,
      loading: true,
      commentContent: "",
      userRate: null
    };
  },
  created() {
    this.selectBook();
  },
  methods: {
    ...mapActions(useCommentStore, ['addNewComment', 'fetchCommentsForBook', 'upvoteComment' , 'downvoteComment']),
    ...mapActions(useRatingStore, ['addNewRate']),
    ...mapActions(useBookStore, ['fetchRatingsForBooks']),
    async upvote(commentId) {
      try {
        const bookId = this.$route.params.id;
        await this.upvoteComment(commentId);

        await this.fetchCommentsForBook(bookId);
      } catch (error) {

      }
    },
    async downvote(commentId) {
      try {
        const bookId = this.$route.params.id;
        
        await this.downvoteComment(commentId);
        await this.fetchCommentsForBook(bookId);
      } catch (error) {

      }
    },
    async addComment() {
      try {
        const bookId = this.$route.params.id;
        const content = this.commentContent;
        const userId = this.user._id;

        await this.addNewComment({
          bookId,
          content,
          userId
        });

        this.commentContent = '';

        await this.fetchCommentsForBook(bookId);

      } catch (error) {
        throw error;
      }
    },
    async addRate() {
      try {
        const bookId = this.$route.params.id;
        const rate = this.userRate;
        const userId = this.user._id;

        await this.addNewRate({
          bookId,
          rate,
          userId
        });

        this.userRate = null;

        await this.fetchRatingsForBooks();
        console.log('Eklenen puanlar', this.book.ratings);

      } catch (error) {

      }
    },
    goToBackBooks() {
      this.$router.push({ name: 'books' });
    },
    async selectBook() {
      const bookId = this.$route.params.id;
      this.book = this.selectedBook(bookId);
      this.loading = false;
      await this.fetchCommentsForBook(bookId);
      console.log('this book detail view created', this.book)
    }
  },
  computed: {
    ...mapState(useBookStore, ['selectedBook']),
    ...mapState(useAuthStore, ['user', 'isLoggedIn']),
    ...mapState(useCommentStore, ['commentsForBook']),
    avarageRating() {
      if (this.book.ratings.length > 0) {
        const totalRating = this.book.ratings.reduce((sum, rating) => sum + rating.rate, 0);

        return {
          rateCount: this.book.ratings.length,
          rateAvg: (totalRating / this.book.ratings.length).toFixed(1)
        }
      } else {
        return {
          rateCount: 0,
          rateAvg: 0
        }
      }
    },
    isUserAlreadyRated() {
      if (!this.user) {
        return false;
      }

      return this.book.ratings.some((rating) => rating.ratedBy._id === this.user._id);
    },
    userRating() {
      const userRatingObj = this.book.ratings.find((rating) => rating.ratedBy._id === this.user._id);

      return userRatingObj ? userRatingObj.rate : 'Bu kitaba puan vermediniz'
    }
  }
};
</script>

<style scoped>
.image-box {
  height: 300px;
  overflow: hidden;
  object-fit: cover !important;
}

.image-box img {
  width: 100% !important;
}

.btn-primary {
  height: 36px;
  min-width: 120px;
  border-radius: 16px;
}

.box {
  border: 1px solid #e2e3e5;
  border-radius: 10px;
  padding: 20px;
}
</style>
