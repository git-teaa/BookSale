<template>
  <NavBar />
  <RouterView />
  <TheFooter />
</template>

<script>
import NavBar from "@/components/NavBar.vue";
import TheFooter from "./components/TheFooter.vue";
export default {
  name: "App",
  data() {
    return {};
  },
  components: {
    NavBar,
    TheFooter
  },
};
</script>

<style lang="css">

  
</style>


