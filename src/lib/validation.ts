import { z } from "zod"

export const shopPaymentSchema = z.object({
    blok: z.string(),
    shop: z.string(),
    contract: z.string(),
    date: z.date(),
    payment: z.number()
})

export const stallPaymentSchema = z.object({
    productType: z.string(),
    blok: z.string(),
    stallCount: z.number(),
    date: z.date(),
    payment: z.number()
})

// yoyma
export const secondaryStallPayment = z.object({
    productType: z.string(),
    stallCount: z.number(),
    date: z.date(),
    payment: z.number()
})

export const otherPaymentSchema = z.object({
    service: z.string(),
    date: z.date(),
    payment: z.number()
})
