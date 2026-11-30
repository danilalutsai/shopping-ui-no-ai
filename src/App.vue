<script setup lang="ts">
import { RouterLink } from 'vue-router';

const links = [
  { name: 'Home', to: '/' },
  { name: 'Shop', to: '/shop' },
];
</script>

<template>
  <nav>
    <RouterLink class="nav-link" v-for="link in links" :key="link.name" :to="link.to">
      {{ link.name }}
    </RouterLink>
  </nav>
  <RouterView />
</template>

<style scoped>
.nav-link {
  margin: 10px;
}
</style>
