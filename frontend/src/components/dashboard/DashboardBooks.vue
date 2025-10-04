<template>
  <!-- Button -->
  <div class="row mb-3">
    <div class="col text-end">
      <button type="button" class="btn btn-primary" @click="openAddModal()">Add Book</button>
    </div>
  </div>

  <!-- Table -->
  <div class="row">
    <div class="col">
      <table class="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Description</th>
            <th>Page</th>
            <th class="text-center">Edit</th>
            <th class="text-center">Delete</th>
          </tr>
        </thead>
        <tbody>
          <TransitionGroup name="list">
            <tr v-for="book in paginatedBooks" :key="book._id">
              <td>{{ book.title }}</td>
              <td>{{ book.author }}</td>
              <td style="max-width: 250px">
                {{ book.description }}
              </td>
              <td>{{ book.pageNumber }}</td>
              <td class="text-center">
                <font-awesome-icon @click="openEditModal(book)" :icon="['far', 'pen-to-square']" class="text-warning" style="cursor: pointer" />
              </td>
              <td class="text-center">
                <font-awesome-icon :icon="['fas', 'trash']" class="text-danger" style="cursor: pointer"
                  @click="deleteBook(book._id, book.title)" />
              </td>
            </tr>
          </TransitionGroup>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Pagination -->
  <div class="row">
    <PaginationWidget :currentPage="currentPage" :totalPages="totalPages" @page-changed="updatePage" />
  </div>

  <!-- Modal -->
  <div class="modal fade" ref="addEditModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="addModalLabel">{{ modalTitle }}</h5>
          <button type="button" class="btn-close" aria-label="Close" @click="modal.hide()"></button>
        </div>
        <div class="modal-body mx-5">
          <div class="col mb-3">
            <label for="title" class="form-label">Title
              <span class="text-danger">*</span>
            </label>
            <input type="text" class="form-control" id="title" name="title" required v-model="bookData.title" />
          </div>
          <div class="col mb-3">
            <label for="author" class="form-label">Author
              <span class="text-danger">*</span>
            </label>
            <input type="text" class="form-control" id="author" name="author" required v-model="bookData.author" />
          </div>
          <div class="col mb-3">
            <label for="description" class="form-label">Description
              <span class="text-danger">*</span>
            </label>
            <textarea name="description" id="description" class="form-control" cols="30" rows="4"
              v-model="bookData.description"></textarea>
          </div>
          <div class="col mb-3">
            <label for="author" class="form-label">Number of Pages
              <span class="text-danger">*</span>
            </label>
            <input type="number" class="form-control" id="numOfPages" name="numOfPages" required
              v-model="bookData.pageNumber" />
          </div>
          <div class="text-end">
            <button type="button" class="btn btn-primary btn-cancel" @click="modal.hide()"
              style="background-color: darkgray !important; border-color: darkgray !important;">
              Close
            </button>
            <button type="button" class="btn btn-primary ms-3" @click="saveBook()">Save</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Modal } from 'bootstrap';
import { mapActions, mapState } from 'pinia';
import { useBookStore } from '@/stores/bookStore.js';
import { useToast } from 'vue-toastification';
import PaginationWidget from '../widgets/PaginationWidget.vue';

export default {
  name: 'DashboardBooks',
  data() {
    return {
      modal: null,
      modalTitle: 'Add Book',
      bookData: {
        title: '',
        author: '',
        description: '',
        pageNumber: null,
      },
      editedBookId: null,
      currentPage: 1,
      itemsPerPage: 5
    }
  },
  components: {
    PaginationWidget
  },
  methods: {
    ...mapActions(useBookStore, ['addNewBook', 'fetchBooksByUploader', 'deleteTheBook', 'editTheBook']),
    saveBook() {
      if (this.modalTitle === 'Add Book') {
        this.addBook();
      } else if(this.modalTitle === 'Edit Book') {
        this.editBook();
      }
    },
    async addBook() {
      try {
        await this.addNewBook(this.bookData);

        this.modal.hide();
        this.clearBookData();

        await this.fetchBooksByUploader();

        this.showToast("The book was created successfully", {
          timeout: 1000,
          type: 'success'
        });

      } catch (error) {
        console.error(error);
      }
    },
    async editBook() {
      try {
        await this.editTheBook(this.editedBookId, this.bookData);

        await this.fetchBooksByUploader();

        this.modal.hide();

        this.showToast('The book was edited successfully', {
          timeout:3000,
          type: 'info'
        });

      } catch (error) {
        console.error(error);
      }
    },
    clearBookData() {
      this.bookData = {
        title: '',
        author: '',
        description: '',
        pageNumber: null
      }
    },
    async deleteBook(bookId, bookTitle) {
      try {
        await this.deleteTheBook(bookId);

        await this.fetchBooksByUploader();

        this.showToast(`${bookTitle} was deleted successfully`, {
          timeout: 3000,
          type: 'warning'
        });

      } catch (error) {
        console.error(error);
      }
    },
    showToast(message, options) {
      const toast = useToast();

      toast(message, {
        position: "top-right",
        closeButton: "button",
        icon: true,
        rtl: false,
        ...options
      });
    },
    openAddModal() {
      this.clearBookData();
      this.modal.show();
      this.modalTitle = 'Add Book';
    },
    openEditModal(existingBook) {
      this.modalTitle = 'Edit Book';
      this.bookData = { ...existingBook };
      this.editedBookId = existingBook._id;
      this.modal.show();
    },
    updatePage(page) {
      this.currentPage = page;
    }
  },
  mounted() {
    this.modal = new Modal(this.$refs.addEditModal);
  },
  created() {
    this.fetchBooksByUploader();
  },
  computed: {
    ...mapState(useBookStore, ['userUploadedBooks']),
    userBooks() {
      // TODO : Kayıt tarihi sırasına göre sıralanmıyor.
      return this.userUploadedBooks.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    totalPages() {
      return Math.ceil(this.userUploadedBooks.length / this.itemsPerPage);
    },
    paginatedBooks() {
      const startIndex = (this.currentPage - 1) * this.itemsPerPage;
      const endIndex = startIndex + this.itemsPerPage;
      return this.userUploadedBooks.slice(startIndex, endIndex);
    }
  }
}
</script>

<style scoped>
/* TODO: Animasyonlar çalışmıyor  */
/* scoped olduğu için çalışmıyor  */
/* .list-enter-active,
.list-leave-active {
  transition: all 2s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateZ(100px);
} */
</style>