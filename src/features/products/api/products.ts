import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "1",
    name: "Coffee Mug",
    sku: "CM-001",
    category: "Mugs",
    price: 49,
    stock: 120,
    status: "active",
    image: "https://picsum.photos/80?1",
    createdAt: "2026-01-10",
  },
  {
    id: "2",
    name: "Travel Mug",
    sku: "TM-002",
    category: "Mugs",
    price: 79,
    stock: 35,
    status: "draft",
    image: "https://picsum.photos/80?2",
    createdAt: "2026-02-01",
  },
  {
    id: "3",
    name: "White Cup",
    sku: "WC-003",
    category: "Cups",
    price: 29,
    stock: 0,
    status: "archived",
    image: "https://picsum.photos/80?3",
    createdAt: "2026-02-20",
  },
];