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
import { cn } from "@/lib/utils";
import { addServiceSchema } from "@/lib/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

const CreateServices = () => {
    const form = useForm<z.infer<typeof addServiceSchema>>({
        resolver: zodResolver(addServiceSchema),
        defaultValues: {
            serviceNumber: 0,
            serviceType: "",
            quantity: 0,
            paidAmount: 0,
        },
    });

    const submit = (values: z.infer<typeof addServiceSchema>) => {
        const parsed = {
            ...values,
            serviceNumber: Number(values.serviceNumber),
            quantity: Number(values.quantity),
            paidAmount: Number(values.paidAmount),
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
                        className="mt-5 flex flex-col"
                    >
                        <div className="flex items-end gap-4 justify-center border-b border-border">
                            <FormField
                                control={form.control}
                                name="serviceNumber"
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
                                                    form.formState.errors.serviceNumber &&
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
                                name="serviceType"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Xizmat turlari</FormLabel>
                                        <FormControl>
                                            <Input
                                                inputMode="numeric"
                                                className={cn(
                                                    "flex items-center w-[300px] border border-[#adbccb] mb-7 bg-white rounded-[3px] !text-[16px] !px-3  focus:outline-none focus:ring-0 focus:ring-transparent shadow-none h-[43px]",
                                                    form.formState.errors.serviceType &&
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
                                name="quantity"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Soni:</FormLabel>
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
                                                    form.formState.errors.quantity &&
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
                                name="paidAmount"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>To'langan:</FormLabel>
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
                                                    form.formState.errors.paidAmount &&
                                                    "!border !border-red-500 mb-0"
                                                )}
                                            />
                                        </FormControl>
                                        <FormMessage className="text-red-500" />
                                    </FormItem>
                                )}
                            />

                        </div>
                        <div className="flex justify-end">
                            <Button
                                variant={"destructive"}
                                className="text-[18px] h-[43px] mb-7 w-[150px] mt-5 mr-16"
                            >
                                қўшиш
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </DialogContent>
    );
};

export default CreateServices;
