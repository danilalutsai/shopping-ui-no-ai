import { type Product } from '@/types/product';
import { loadData } from './client';

export async function getProduct(id: number): Promise<Product> {
  const product = await loadData<Product>(`products/${id}`);
  return product;
}

function getProducts(): Product[] {
}
