

import {z} from"zod";

export const productSchema = z.object(
    {
        id: z.number(),
        name: z.string().min(1, "Name is required").default("Unnamed Product"),
        price: z.number().min(0, "Price must be non-negative"),
        category: z.string().optional(),
    }
);


//domain model - what is person in the application
export type product = z.infer<typeof productSchema>;   //convert to type