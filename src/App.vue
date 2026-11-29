<script setup lang="ts">
import { getProduct } from './api/products';
  console.log('A message');
  getProduct(1).then((x) => console.log(x.title));
</script>

<template>
  <h2>Welcome to my online-shop</h2>
</template>

<style scoped></style>
