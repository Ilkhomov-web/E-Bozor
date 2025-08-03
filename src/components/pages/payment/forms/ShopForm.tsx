import { shopPaymentSchema } from "@/lib/validation";
import React from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { SelectTrigger } from "@radix-ui/react-select";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { currentTime } from "../../constants";

const ShopForm = ({ handlePay }: any) => {
  const form = useForm<z.infer<typeof shopPaymentSchema>>({
    defaultValues: {
      date: new Date(),
    },
    resolver: zodResolver(shopPaymentSchema),
  });
  return (
    <div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handlePay)}
          className="flex flex-col justify-center gap-4 mt-5"
        >
          <FormField
            control={form.control}
            name="blok"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger
                      className={cn(
                        "flex items-center bg-white rounded-[12px] py-2 px-3 focus:outline-none cursor-pointer",
                        form.formState.errors.blok && "border border-red-500"
                      )}
                    >
                      <SelectValue placeholder="Блокни танланг" />
                      <ChevronDown className="ml-auto h-4 w-4 text-muted-foreground" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="development">Development</SelectItem>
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
            name="shop"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger
                      className={cn(
                        "flex items-center bg-white rounded-[12px] py-2 px-3 focus:outline-none cursor-pointer",
                        form.formState.errors.shop && "border border-red-500"
                      )}
                    >
                      <SelectValue placeholder="Дўкон" />
                      <ChevronDown className="ml-auto h-4 w-4 text-muted-foreground" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="development">Development</SelectItem>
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
            name="contract"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger
                      className={cn(
                        "flex items-center bg-white rounded-[12px] py-2 px-3 focus:outline-none cursor-pointer",
                        form.formState.errors.contract &&
                        "border border-red-500"
                      )}
                    >
                      <SelectValue placeholder="Шартномани танланг" />
                      <ChevronDown className="ml-auto h-4 w-4 text-muted-foreground" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />
          <input
            type="text"
            disabled
            placeholder="Тадбиркор"
            className="bg-white rounded-[12px] py-2 px-3"
          />
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <Popover>
                  <PopoverTrigger
                    className={cn(
                      "bg-white rounded-[12px] px-3 focus:outline-none cursor-pointer shadow-none h-[40px] flex items-center",
                      form.formState.errors.date
                        ? "border border-red-500"
                        : "border-none"
                    )}
                    asChild
                  >
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value
                          ? format(field.value, "P")
                          : format(currentTime, "P")}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
          <p>1 kun</p>
          <FormField
            control={form.control}
            name="payment"
            render={({ field }) => (
              <FormItem>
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
                      "flex items-center bg-white rounded-[12px] !text-[16px] !px-3  focus:outline-none focus:ring-0 focus:ring-transparent shadow-none h-[43px]",
                      form.formState.errors.payment
                        ? "!border !border-red-500"
                        : "border-none"
                    )}
                    // disabled={isLoading}
                    placeholder="Сумма (сўм)"
                  // {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />
          <Button variant={"destructive"} className="text-[18px] h-[48px] mb-6">
            Рўйхатга олиш
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ShopForm;
