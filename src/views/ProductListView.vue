<script setup lang="ts">
import { useProducts } from '@/composables/useProducts';
import { onMounted } from 'vue';
import ProductCard from '@/components/ProductCard.vue';

const { products, loading, error, loadProducts } = useProducts();

onMounted(loadProducts);
</script>

<template>
  <h2 class="text-yellow-600">Available products:</h2>

  <p v-if="loading">Loading...</p>
  <p v-else-if="error">{{ error }}</p>

  <ul v-else>
    <ProductCard v-for="product in products" :key="product.id" :product="product" class="my-10" />
  </ul>
</template>

<style scoped></style>
