import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { cartResponseSchema } from '@/types/product';

// Separate core logic for easier testing without Next.js Request dependencies
export async function generateCartProducts(prompt: string, locale: string = 'zh-TW') {
    if (!prompt || typeof prompt !== 'string' || prompt.trim() === '') {
        throw new Error('Prompt is required');
    }

    // Fallback Mock Response when OPENAI_API_KEY is missing (for local dev testing)
    if (!process.env.OPENAI_API_KEY) {
        console.warn("[AuraCart] OPENAI_API_KEY is missing. Returning mocked AI response.");
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate LLM delay

        const isZH = locale === 'zh-TW';
        return {
            intent: isZH ? `為您精選：${prompt}` : `Curated for: ${prompt}`,
            products: [
                {
                    id: "mock-gen-1",
                    title: isZH ? `專屬推薦 ${prompt} (一)` : `Curated Item for ${prompt} (1)`,
                    description: isZH ? "這是由 AI 根據您的意圖為您尋找的最佳推薦單品。" : "An AI-curated item perfectly matching your intent.",
                    price: 89.99,
                    category: "Tech",
                    image_url: "/images/products/mock1.jpg",
                    tags: ["ai-curated", "custom"]
                },
                {
                    id: "mock-gen-2",
                    title: isZH ? `熱銷組合 ${prompt} (二)` : `Popular Item for ${prompt} (2)`,
                    description: isZH ? "廣受好評的款式，能完美融入您的使用情境。" : "Highly rated style that fits perfectly into your scenario.",
                    price: 45.00,
                    category: "Apparel",
                    image_url: "/images/products/mock2.jpg",
                    tags: ["stylish", "popular"]
                },
                {
                    id: "mock-gen-3",
                    title: isZH ? `質感選品 ${prompt} (三)` : `Premium Item for ${prompt} (3)`,
                    description: isZH ? "提升生活質感的設計小物，是不可或缺的良伴。" : "A design gadget to improve quality of life, an indispensable companion.",
                    price: 120.50,
                    category: "Home",
                    image_url: "/images/products/mock3.jpg",
                    tags: ["premium", "lifestyle"]
                },
                {
                    id: "mock-gen-4",
                    title: isZH ? `實用必備 ${prompt} (四)` : `Essential Item for ${prompt} (4)`,
                    description: isZH ? "實用且耐用的經典產品，隨時準備派上用場。" : "Practical and durable classic ready to be used anytime.",
                    price: 29.90,
                    category: "Tech",
                    image_url: "/images/products/mock4.jpg",
                    tags: ["essential", "classic"]
                }
            ]
        };
    }

    // Call OpenAI when key is available
    const { object } = await generateObject({
        model: openai('gpt-4o-mini'),
        schema: cartResponseSchema,
        prompt: `Based on the following user intent and target locale/language "${locale}", generate an array of 4 to 8 products that fit the scenario perfectly.
    
    User Intent: "${prompt}"
    
    Requirements:
    - All output text strings (intent, title, description) MUST be in the correct language for the locale: ${locale}. (e.g. Traditional Chinese for 'zh-TW', English for 'en').
    - The 'intent' field should accurately summarize what the user is looking for.
    - Each product MUST have a realistic image_url from Picsum Photos. Use format: "https://picsum.photos/seed/{random-word-from-title}/500/400".
    - Prices should be realistic in USD.
    - Generate varied products (don't recommend identical items).`,
        temperature: 0.7,
    });

    return object;
}
