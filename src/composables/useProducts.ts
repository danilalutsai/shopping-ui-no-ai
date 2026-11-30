import { ref } from 'vue';
import { getProducts } from '@/api/products';
import { type Product } from '@/types/product';

export function useProducts() {
  const products = ref<Product[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function loadProducts() {
    loading.value = true;
    error.value = null;

    try {
      const data = await getProducts();
      products.value = data.products;

    } catch (err) {
      console.error(err);
      error.value = 'Could not load products from the database. Please, try again.';

    } finally {
      loading.value = false;
    }
  }

  return { products, loading, error, loadProducts };
}
