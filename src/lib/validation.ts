import { z } from "zod";

export const shopPaymentSchema = z.object({
  blok: z.string(),
  shop: z.string(),
  contract: z.string(),
  date: z.date(),
  payment: z.number(),
});

export const stallPaymentSchema = z.object({
  productType: z.string(),
  blok: z.string(),
  stallCount: z.number(),
  date: z.date(),
  payment: z.number(),
});

// yoyma
export const secondaryStallPayment = z.object({
  productType: z.string(),
  stallCount: z.number(),
  date: z.date(),
  payment: z.number(),
});

export const otherPaymentSchema = z.object({
  service: z.string(),
  date: z.date(),
  payment: z.number(),
});

export const addStallSchema = z.object({
  number: z.number(),
  name: z.string(),
  jshr: z.number(),
  productType: z.string(),
  activety: z.string(),
  stallNumber: z.number(),
});

export const addServiceSchema = z.object({
  serviceNumber: z.number({ required_error: "Pақами керак" }),
  serviceType: z.string().min(1, "Xizmat turi керак"),
  quantity: z.number({ required_error: "Сони керак" }),
  paidAmount: z.number({ required_error: "To'langan сумма керак" }),
})
