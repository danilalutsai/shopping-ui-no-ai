import type { Product, ProductsResponse } from '@/types/product';
import { loadData } from './client';

export async function getProduct(id: number): Promise<Product> {
  return loadData<Product>(`products/${id}`);
}

export async function getProducts(): Promise<ProductsResponse> {
  const products = await loadData<ProductsResponse>('products');
  return products;
}
