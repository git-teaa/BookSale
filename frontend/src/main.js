import "bootstrap/dist/css/bootstrap.min.css";
import "@/assets/styles.css";

import { createApp } from "vue";
import App from "./App.vue";
import router from "@/router/index.js";
import { createPinia } from "pinia";

import { library } from "@fortawesome/fontawesome-svg-core";

/* import font awesome icon component */
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

/* import specific icons */
import {
  faUserSecret,
  faLeftLong,
  faTrash,
  faThumbsUp,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import {
  faThumbsUp as farThumbsUp,
  faPenToSquare,
} from "@fortawesome/free-regular-svg-icons";
import { useBookStore } from "./stores/bookStore";
import { useAuthStore } from "./stores/authStore";
import { useCommentStore } from "./stores/commentStore";

import Toast, { useToast } from "vue-toastification";
import "vue-toastification/dist/index.css";
import axios from "axios";

const toast = useToast();

toast.success("The new book was added successfully", {
  position: "top-right",
  timeout: 1000,
  closeButton: "button",
});

/* add icons to the library */
library.add(
  faUserSecret,
  faLeftLong,
  faThumbsUp,
  faTrash,
  faPenToSquare,
  farThumbsUp,
  faArrowLeft
);
const pinia = createPinia();
const authStore = useAuthStore(pinia);

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      //Display toast message
      toast.error("Your token has expired, forwarding login page", {
        position: "top-right",
        timeout: 3000,
        closeButton: "button",
        icon: true,
        rtl: false,
      });

      setTimeout(() => {
        authStore.logout();
        router.push("/login");
      }, 3000);
    }
  }
);

const storedUser = localStorage.getItem("user");

if (storedUser) {
  const userData = JSON.parse(storedUser);
  useAuthStore(pinia).user = userData.user;

  const token = userData.token;

  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
}

const bookStore = useBookStore(pinia);
const commentStore = useCommentStore(pinia);

const init = async () => {
  try {
    await Promise.all([bookStore.fetchBooks(), commentStore.fetchComments()]);

    const app = createApp(App);
    app.use(pinia);
    app.use(router);
    app.component("font-awesome-icon", FontAwesomeIcon);
    app.use(Toast);
    app.mount("#app");
  } catch (error) {
    console.log(error);
  }
};

init();