import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3, "Name is required"),
  sku: z.string().min(2, "SKU is required"),
  price: z.coerce.number().min(0),
  stock: z.coerce.number().min(0),
  category: z.string().min(1),
  status: z.enum(["active", "draft", "archived"]),
  description: z.string().optional(),
});

export type ProductFormValues = z.infer<typeof productSchema>;