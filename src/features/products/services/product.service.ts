import { products } from "../api/products";
import type { Product } from "../types/product";

class ProductService {
  async getAll(): Promise<Product[]> {
    return Promise.resolve(products);
  }

  async getById(id: string): Promise<Product | undefined> {
    return Promise.resolve(products.find((p) => p.id === id));
  }

  async create(product: Product) {
    return Promise.resolve(product);
  }

  async update(product: Product) {
    return Promise.resolve(product);
  }

  async delete(id: string) {
    return Promise.resolve(id);
  }
}

export const productService = new ProductService();