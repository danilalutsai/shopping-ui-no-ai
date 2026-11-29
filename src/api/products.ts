import type { Product, ProductsResponse } from '@/types/product';
import { loadData } from './client';

export async function getProduct(id: number): Promise<Product> {
  const product = await loadData<Product>(`products/${id}`);
  return product;
}

export async function getProducts(): Promise<ProductsResponse> {
  const products = await loadData<ProductsResponse>('products');
  return products;
}
