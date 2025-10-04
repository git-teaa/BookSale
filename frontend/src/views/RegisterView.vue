<template>
  <section class="full-section-height">
    <div class="container">
      <div class="d-flex justify-content-center">
        <h1 class="display-3">Register</h1>
      </div>
      <form class="mt-3" @submit.prevent="submitForm">
        <div class="text-center" v-if="showGenericWarningMessage">
          <span class="text-danger small">Something happened, please try again!!!</span>
        </div>
        <div class="row justify-content-center">
          <!-- Username Field (Medium and Larger Screens) -->
          <div class="col-md-6 col-8 mb-3">
            <label for="username" class="form-label">Username</label>
            <span class="text-danger">*</span>
            <input type="text" class="form-control" id="username" name="username" v-model.trim="formData.username"
              required autocomplete="off"
              :class="{ 'is-valid': isUsernameValid, 'is-invalid': !isUsernameValid && showUsernameWarningMessage || existingUsername === formData.username }"
              @focus="showUsernameWarningMessage = true" @blur="showUsernameWarningMessage = false">
            <span class="text-danger small" v-if="showUsernameWarningMessage && !isUsernameValid">Username must be
              between 3 and 20
              characters</span>
            <span class="text-danger small" v-if="existingUsername === formData.username">{{ `${existingUsername} is
              already exist` }}</span>
          </div>
        </div>

        <div class="row justify-content-center">
          <!-- Email Field (Medium and Larger Screens) -->
          <div class="col-md-6 col-8 mb-3">
            <label for="email" class="form-label">Email</label>
            <span class="text-danger">*</span>
            <input type="email" class="form-control" id="email" name="email" v-model.trim="formData.email" required
              autocomplete="off"
              :class="{ 'is-valid': isEmailValid, 'is-invalid': !isEmailValid && showEmailWarningMessage || existingEmail === formData.email }"
              @focus="showEmailWarningMessage = true" @blur="showEmailWarningMessage = false">
            <span class="text-danger small" v-if="showEmailWarningMessage && !isEmailValid">Please provide a valid
              email</span>
            <span class="text-danger small" v-if="existingEmail === formData.email">{{ `${existingEmail} is already
              exist` }}</span>
          </div>
        </div>

        <!-- Password Field -->
        <div class="row justify-content-center">
          <div class="col-md-6 col-8 mb-3">
            <label for="password" class="form-label">Password</label>
            <span class="text-danger">*</span>
            <input type="password" class="form-control" id="password" name="password" v-model.trim="formData.password"
              required autocomplete="off"
              :class="{ 'is-valid': isPasswordValid, 'is-invalid': !isPasswordValid && showPasswordWarningMessage }"
              @focus="showPasswordWarningMessage = true" @blur="showPasswordWarningMessage = false">
            <span class="text-danger small" v-if="showPasswordWarningMessage && !isPasswordValid">Password must be
              minimum 6 characters</span>
          </div>
        </div>


        <!-- Submit Button -->
        <div class="row justify-content-center">
          <div class="col-md-6 col-8 mb-3">
            <button :disabled="!isFormValid" type="submit" class="btn btn-primary w-100">Register</button>
            <span v-if="!isFormValid" class="text-danger small">* Please complete all of the required fields!</span>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>

<script>
import { useAuthStore } from '@/stores/authStore.js';
import { mapActions } from 'pinia';
import { useToast } from 'vue-toastification';

export default {
  name: "RegisterView",
  data() {
    return {
      formData: {
        username: "",
        email: "",
        password: ""
      },
      showUsernameWarningMessage: false,
      showEmailWarningMessage: false,
      showPasswordWarningMessage: false,
      existingEmail: null,
      existingUsername: null,
      showGenericWarningMessage: false
    }
  },
  methods: {
    ...mapActions(useAuthStore, ['register']),
    async submitForm() {
      try {
        await this.register(this.formData);

        const toast = useToast();
        toast.success("You will be redirected to login page", {
          position: "top-right",
          timeout: 3500,
          closeButton: "button",
        });

        setTimeout(() => {
          this.$router.push("/login");
        },4000);

      } catch (err) {
        console.log("Registeration failed", err.data.error);
        if (err.data.error === "This email already has been created") {
          this.existingEmail = this.formData.email;
        } else if (err.data.error === "This username already has been created.") {
          this.existingUsername = this.formData.username;
        } else {
          this.showGenericWarningMessage = true;
          this.clearData();
        }
      }
    },
    clearData() {
      this.formData = {
        username: "",
        email: "",
        password: ""
      }
    }
  },
  computed: {
    isUsernameValid() {
      return (this.formData.username.length >= 3 && this.formData.username.length <= 20);
    },
    isEmailValid() {
      // Aşağıdaki regexe göre uygunsa true değilse false döner.
      return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(this.formData.email);
    },
    isPasswordValid() {
      return (this.formData.password.length >= 6);
    },
    isFormValid() {
      return this.isUsernameValid && this.isEmailValid && this.isPasswordValid;
    }
  }
}
</script>

<style scoped>

</style>

