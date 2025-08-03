import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { addStallSchema } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

const CreateShelf = () => {
  const form = useForm<z.infer<typeof addStallSchema>>({
    resolver: zodResolver(addStallSchema),
    defaultValues: {
      activety: '',
      jshr: 0,
      name: '',
      number: 0,
      productType: '',
      stallNumber: 0
    }
  });

  const submit = (values: z.infer<typeof addStallSchema>) => {
    const parsed = {
            ...values,
            jshr: Number(values.jshr),
            number: Number(values.number),
            stallNumber: Number(values.stallNumber),
        };

        console.log("Form qiymatlari:", parsed);
        form.reset();
  };
  return (
    <DialogContent className="p-0 overflow-hidden !max-w-[1228px] w-full">
      <VisuallyHidden>
        <DialogTitle>
          Modal sarlavhasi (ko‘rinmaydi, lekin screen reader o‘qiydi)
        </DialogTitle>
        <DialogDescription>
          Modal sarlavhasi (ko‘rinmaydi, lekin screen reader o‘qiydi)
        </DialogDescription>
      </VisuallyHidden>
      <h3 className="bg-[#e3e7f5] p-4 font-normal text-black">Раста қўшиш</h3>
      <div className="px-4">
        <Form {...form}>
          <form
            key={form.formState.submitCount}
            onSubmit={form.handleSubmit(submit)}
            className="mt-5"
          >
            <div className="flex items-end gap-4 justify-between border-b border-border">
              <FormField
                control={form.control}
                name="number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pақами:</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        inputMode="numeric"
                        {...field}
                        value={field.value?.toString() ?? ""}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^\d*$/.test(value)) {
                            field.onChange(value === "" ? 0 : Number(value));
                          }
                        }}
                        className={cn(
                          "flex items-center max-w-[80px] border border-[#adbccb] mb-7 rounded-[3px] !text-[16px] !px-3  focus:outline-none focus:ring-0 focus:ring-transparent shadow-none h-[43px]",
                          form.formState.errors.number &&
                          "!border !border-red-500 mb-0"
                        )}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>эгаси Ф.И.О:</FormLabel>
                    <FormControl>
                      <Input
                        inputMode="numeric"
                        className={cn(
                          "flex items-center w-[300px] border border-[#adbccb] mb-7 bg-white rounded-[3px] !text-[16px] !px-3  focus:outline-none focus:ring-0 focus:ring-transparent shadow-none h-[43px]",
                          form.formState.errors.name &&
                          "!border !border-red-500 mb-0"
                        )}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="jshr"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>эгаси СТИР/ПИНФЛ:</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        inputMode="numeric"
                        {...field}
                        value={field.value?.toString() ?? ""}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^\d*$/.test(value)) {
                            field.onChange(value === "" ? 0 : Number(value));
                          }
                        }}
                        className={cn(
                          "flex items-center border border-[#adbccb] mb-7 bg-white rounded-[3px] !text-[16px] !px-3  focus:outline-none focus:ring-0 focus:ring-transparent shadow-none h-[43px]",
                          form.formState.errors.jshr &&
                          "!border !border-red-500 mb-0"
                        )}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="productType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>маҳсулот:</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger
                          className={cn(
                            "flex items-center w-[150px] border-[#adbccb] mb-7 bg-white rounded-[3px] min-h-[43px] py-2 px-3 focus:outline-none cursor-pointer",
                            form.formState.errors.productType &&
                            "border border-red-500 mb-0"
                          )}
                        >
                          <SelectValue placeholder="Блокни танланг" />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          <SelectItem value="design">Design</SelectItem>
                          <SelectItem value="development">
                            Development
                          </SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="activety"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>маҳсулот:</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger
                          className={cn(
                            "flex items-center w-[150px] border-[#adbccb] mb-7 bg-white rounded-[3px] min-h-[43px] py-2 px-3 focus:outline-none cursor-pointer",
                            form.formState.errors.activety &&
                            "border border-red-500 mb-0"
                          )}
                        >
                          <SelectValue placeholder="Блокни танланг" />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          <SelectItem value="design">бўш</SelectItem>
                          <SelectItem value="marketing">банд</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="stallNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>тартиб рақами:</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        inputMode="numeric"
                        {...field}
                        value={field.value?.toString() ?? ""}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^\d*$/.test(value)) {
                            field.onChange(value === "" ? 0 : Number(value));
                          }
                        }}
                        className={cn(
                          "flex items-center border border-[#adbccb] mb-7 bg-white rounded-[3px] !text-[16px] !px-3  focus:outline-none focus:ring-0 focus:ring-transparent shadow-none h-[43px]",
                          form.formState.errors.stallNumber &&
                          "!border !border-red-500 mb-0"
                        )}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500" />
                  </FormItem>
                )}
              />
            </div>
            <Button
              variant={"destructive"}
              className="text-[18px] flex-1 h-[43px] mb-7 w-[150px] mt-5"
            >
              қўшиш
            </Button>
          </form>
        </Form>
      </div>
    </DialogContent>
  );
};

export default CreateShelf;
