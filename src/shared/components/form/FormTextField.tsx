import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";

import { Input } from "@/shared/ui/input";

type Props = {
  control: any;
  name: string;
  label: string;
  placeholder?: string;
};

export default function FormTextField({
  control,
  name,
  label,
  placeholder,
}: Props) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>

          <FormLabel>
            {label}
          </FormLabel>

          <FormControl>
            <Input
              placeholder={placeholder}
              {...field}
            />
          </FormControl>

          <FormMessage />

        </FormItem>
      )}
    />
  );
}