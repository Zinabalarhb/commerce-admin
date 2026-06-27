import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/shared/ui/button";
 import { Form } from "@/shared/ui/form";
import {
  productSchema,
  type ProductFormValues,
} from "../schemas/product.schema";
// import FormTextField from "@/shared/components/form/FormTextField";
// import FormNumberField from "@/shared/components/form/FormNumberField";
// import FormTextareaField from "@/shared/components/form/FormTextareaField";
// import FormSelectField from "@/shared/components/form/FormSelectField";
// import { FormTextField } from '@/SRC/shared/components/form/FormTextField';
// أو استخدام مسار نسبي خاطئ مثل:
import  FormTextField  from '../../../shared/components/form/FormTextField';
import  FormNumberField  from '../../../shared/components/form/FormNumberField';
import  FormSelectField  from '../../../shared/components/form/FormSelectField';
import  FormTextareaField from '../../../shared/components/form/FormTextareaField';


export default function ProductForm() {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),

    defaultValues: {
      name: "",
      sku: "",
      price: 0,
      stock: 0,
      category: "",
      status: "draft",
      description: "",
    },
  });

  const onSubmit = (values: ProductFormValues) => {
    console.log(values);
  };

  return (
  <Form {...form}>
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <FormTextField
        control={form.control}
        name="name"
        label="Product Name"
      />

      <FormTextField
        control={form.control}
        name="sku"
        label="SKU"
      />

      <FormNumberField
        control={form.control}
        name="price"
        label="Price"
      />

      <FormNumberField
        control={form.control}
        name="stock"
        label="Stock"
      />

      <FormSelectField
        control={form.control}
        name="category"
        label="Category"
        options={[
          { value: "cups", label: "Cups" },
          { value: "mugs", label: "Mugs" },
          { value: "accessories", label: "Accessories" },
        ]}
      />

      <FormSelectField
        control={form.control}
        name="status"
        label="Status"
        options={[
          { value: "active", label: "Active" },
          { value: "draft", label: "Draft" },
          { value: "archived", label: "Archived" },
        ]}
      />

      <FormTextareaField
        control={form.control}
        name="description"
        label="Description"
      />

      <Button
        type="submit"
        className="w-full"
      >
        Save Product
      </Button>
    </form>
  </Form>
);
}