<script setup lang="ts">
import { type Product } from '@/types/product';

defineProps<{ product: Product }>();
</script>

<template>
  <div class="card md:grid md:grid-cols-2 md:grid-rows-2">
    <h3 class="text-xl font-mono m-5">{{ product.title }} <br />{{ product.price }}</h3>
    <img :src="product.thumbnail" :alt="product.title">
    <p class="md:col-start-2 md:row-start-1 md:row-span-2 text-lg m-5">{{ product.description }}</p>
  </div>
</template>

<style scoped>

</style>
