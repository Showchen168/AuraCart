import { generateCartProducts } from './core';

// Mock OpenAI call inside testing environment
jest.mock('ai', () => ({
    generateObject: jest.fn().mockResolvedValue({
        object: {
            intent: 'Mock Intent',
            products: [
                {
                    id: 'p1',
                    title: 'Mock Product',
                    description: 'A beautifully mocked product.',
                    price: 19.99,
                    category: 'Tech',
                    image_url: 'https://images.unsplash.com/photo-123456789',
                    tags: ['mock', 'test']
                }
            ]
        }
    })
}));

describe('generateCartProducts Core Logic', () => {
    it('returns a structured object of products when provided a valid prompt', async () => {
        const data = await generateCartProducts('I want to go camping');

        expect(data).toHaveProperty('intent', 'Mock Intent');
        expect(data).toHaveProperty('products');
        expect(Array.isArray(data.products)).toBe(true);
        expect(data.products[0]).toHaveProperty('title', 'Mock Product');
    });

    it('throws an error when prompt is missing', async () => {
        // @ts-ignore - simulating missing param
        await expect(generateCartProducts()).rejects.toThrow('Prompt is required');
    });

    it('throws an error when prompt is empty spaces', async () => {
        await expect(generateCartProducts('    ')).rejects.toThrow('Prompt is required');
    });
});
