<template>
  <div class="row">
    <div class="col-lg-6">
       {{ user }}
      <h2 class="mb-4">User Information</h2>
      <form action="">
        <div class="mb-3">
          <label for="username">Username</label>
          <input type="text" id="username" class="form-control" v-model="userInfo.username" :disabled="!editMode">
        </div>
        <div class="mb-3">
          <label for="email">Email</label>
          <input type="email" id="email" class="form-control" v-model="userInfo.email" :disabled="!editMode">
        </div>
        <div class="mb-3">
          <label for="password">Password</label>
          <input type="password" id="password" class="form-control" v-model="userInfo.password" :disabled="!editMode">
        </div>
        <button @click="!editMode ? toggleEditMode() : saveUserInfo()" type="button" class="btn btn-primary">{{
          editMode ? 'Save' : 'Edit' }}</button>
        <button v-if="editMode" @click="cancelEditMode" type="button" class="btn btn-primary ms-3 btn-cancel"
          style="background-color: darkgray !important; border-color: darkgray !important;">Cancel</button>
      </form>
    </div>
    <div class="col-lg-6">

    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/authStore.js';
import { useUserStore } from '@/stores/userStore.js';
import { mapState, mapActions } from 'pinia';
import { useToast } from 'vue-toastification';
export default {
  name: 'DashboardGeneral',
  data() {
    return {
      userInfo: {
        username: "",
        email: "",
        password: ""
      },
      editMode: false
    }
  },
  created() {
    this.userInfo.username = this.user.username;
    this.userInfo.email = this.user.email;
  },
  computed: {
    ...mapState(useAuthStore, ["user"]),
  },
  methods: {
    ...mapActions(useUserStore, ['updateUserDetails']),
    ...mapActions(useAuthStore, ['logout']),
    toggleEditMode() {
      this.editMode = !this.editMode;
    },
    async saveUserInfo() {
      try {
        await this.updateUserDetails(this.userInfo);

        const toast = useToast();
        toast.success("Please login with new details", {
          position: "top-right",
          timeout: 3500,
          closeButton: "button",
        });

        setTimeout(() => {
          this.logout();
        }, 4000);
      } catch (error) {
        throw error;
      }
    },
    cancelEditMode() {
      this.editMode = false;
      this.userInfo.username = this.user.username;
      this.userInfo.email = this.user.email;
      this.userInfo.password = "";
    }
  }

  
}
</script>

<style scoped></style>