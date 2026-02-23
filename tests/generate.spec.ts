import { test, expect } from '@playwright/test';

test.describe('Agentic Commerce API Generation', () => {
    test.beforeEach(async ({ page }) => {
        // Mock the API response so we don't hit OpenAI during automated E2E testing
        await page.route('*/**/api/generate-cart', async route => {
            const json = {
                intent: 'Camping Gear',
                products: [
                    {
                        id: 'mock1',
                        title: 'Ultra-Light Tent',
                        description: 'A 2-person tent perfect for backpacking.',
                        price: 150.00,
                        category: 'Apparel',
                        image_url: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=500&auto=format&fit=crop&q=60',
                        tags: ['camping', 'outdoor', 'tent']
                    },
                    {
                        id: 'mock2',
                        title: 'Compact Sleeping Bag',
                        description: 'Stay warm down to 10 degrees.',
                        price: 89.99,
                        category: 'Home',
                        image_url: 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?w=500&auto=format&fit=crop&q=60',
                        tags: ['warm', 'sleep', 'camping']
                    }
                ]
            };

            // Artificial delay to simulate LLM Generation Time
            await new Promise(resolve => setTimeout(resolve, 1500));

            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify(json)
            });
        });
    });

    test('should allow user to search and view generated products', async ({ page }) => {
        await page.goto('/');

        // Find input and submit button
        const searchInput = page.getByPlaceholder(/search|I want to find gear/i).first();
        const ctaButton = page.getByRole('button', { name: /try it now|立即體驗/i }).first();

        // Type search query
        await searchInput.fill('camping gear');

        // Click generate
        await ctaButton.click();

        // Wait for Loading State text instead of dynamic button
        await expect(page.locator('text=/AI is curating/i').or(page.locator('text=/AI 正在/i'))).toBeVisible();

        // Wait for mocked response and UI update
        await expect(page.locator('text=/Curated for: Camping Gear/i').or(page.locator('text=/為您精選：Camping Gear/i'))).toBeVisible({ timeout: 5000 });

        // Check if mocked product appears
        await expect(page.locator('text=Ultra-Light Tent')).toBeVisible();
        await expect(page.locator('text=Compact Sleeping Bag')).toBeVisible();

        // Check if old mock product is gone (e.g. "Airy Beach Dress")
        await expect(page.locator('text=Airy Beach Dress')).not.toBeVisible();
    });
});
