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
};

export default function FormNumberField({
  control,
  name,
  label,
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
              type="number"
              {...field}
            />

          </FormControl>

          <FormMessage />

        </FormItem>
      )}
    />
  );
}