<script setup lang="ts">
import { type Product } from '@/types/product';

defineProps<{ product: Product }>();
</script>

<template>
  <div class="card">
    <h3>{{ product.title }}</h3>
    <img :src="product.thumbnail" :alt="product.title">
    <h4>{{ product.price }}</h4>
    <p>{{ product.description }}</p>
  </div>
</template>

<style scoped>

</style>
