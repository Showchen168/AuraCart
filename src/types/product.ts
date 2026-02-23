import { z } from 'zod';

export const productSchema = z.object({
    id: z.string().describe("Unique identifier for the product, e.g., 'p1', 'p2'"),
    title: z.string().describe("The name or title of the product"),
    description: z.string().describe("A compelling short description of the product, max 2 sentences"),
    price: z.number().describe("The price of the product in USD"),
    category: z.enum(["Apparel", "Tech", "Home"]).describe("The category the product belongs to"),
    image_url: z.string().describe("A realistic Unsplash image URL matching the product. For example: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60'"),
    tags: z.array(z.string()).describe("An array of 2-3 relevant tags or keywords for the product"),
});

export const cartResponseSchema = z.object({
    intent: z.string().describe("A brief summary of what the user requested"),
    products: z.array(productSchema).describe("An array of 4 to 8 uniquely generated products tailored to the user's intent"),
});

export type Product = z.infer<typeof productSchema>;
export type CartResponse = z.infer<typeof cartResponseSchema>;
