<template>
  <section class="full-section-height">
    <div class="container">
      <form class="mt-3" @submit.prevent="submitForm">

        <div class="row justify-content-center">
          <!-- Email Field (Medium and Larger Screens) -->
          <div class="col-md-6 col-8 mb-3">
            <label for="email" class="form-label">Email</label>
            <input type="email" class="form-control" id="email" name="email" v-model.trim="formData.email" required
              autocomplete="off"
              :class="{ 'is-valid': isEmailValid, 'is-invalid': !isEmailValid && showEmailWarningMessage}"
              @focus="showEmailWarningMessage = true" @blur="showEmailWarningMessage = false">
            <span class="text-danger small" v-if="showEmailWarningMessage && !isEmailValid">Please provide a valid
              email</span>
            <span class="text-danger small" v-if="notFoundEmail === formData.email">{{ `${notFoundEmail} was not found` }}</span>
          </div>
        </div>

        <!-- Password Field -->
        <div class="row justify-content-center">
          <div class="col-md-6 col-8 mb-3">
            <label for="password" class="form-label">Password</label>
            <input type="password" class="form-control" id="password" name="password" v-model.trim="formData.password"
              required autocomplete="off"
              :class="{ 'is-valid': isPasswordValid, 'is-invalid': !isPasswordValid && showPasswordWarningMessage }"
              @focus="showPasswordWarningMessage = true" @blur="showPasswordWarningMessage = false" @input="isPasswordMatch = true">
            <span class="text-danger small" v-if="showPasswordWarningMessage && !isPasswordValid">Password must be
              minimum 6 characters</span>
              <span class="text-danger small" v-if="!isPasswordMatch">Your password is not true</span>
          </div>
        </div>


        <!-- Submit Button -->
        <div class="row justify-content-center">
          <div class="col-md-6 col-8 mb-3">
            <button :disabled="!isFormValid" type="submit" class="btn btn-primary w-100">Login</button>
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
  name: "LoginView",
  data() {
    return {
      formData: {
        email: "",
        password: ""
      },
      showEmailWarningMessage: false,
      showPasswordWarningMessage: false,
      notFoundEmail: null,
      isPasswordMatch: true
    }
  },
  methods: {
    ...mapActions(useAuthStore, ["login"]),
    async submitForm() {
      try {
        await this.login(this.formData);

        const toast = useToast();
        toast.success("You will be redirected to dashboard page", {
          position: "top-right",
          timeout: 3500,
          closeButton: "button",
        });

        setTimeout(() => {
          this.$router.push("/dashboard");
        },4000);

      } catch (data) {
        const { error } = data;
        if (error === "Email or password is incorrect") {
          this.notFoundEmail = this.formData.email;
        } else if(error === "Incorrect password") {
          this.isPasswordMatch = false;
        }
      }
    }
  },
  computed: {
    isEmailValid() {
      // Aşağıdaki regexe göre uygunsa true değilse false döner.
      return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(this.formData.email);
    },
    isPasswordValid() {
      return (this.formData.password.length >= 6);
    },
    isFormValid() {
      return this.isEmailValid && this.isPasswordValid;
    }
  }
}
</script>

<style scoped></style>