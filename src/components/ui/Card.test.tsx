import React from 'react';
import { render, screen } from '@testing-library/react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';

describe('Card Component', () => {
    it('renders basic card correctly', () => {
        render(
            <Card data-testid="card-root">
                <p>Card content</p>
            </Card>
        );
        const card = screen.getByTestId('card-root');
        expect(card).toBeInTheDocument();

        // Check background, rounding and shadow based on specs
        expect(card).toHaveClass('bg-white', 'shadow-sm', 'rounded-2xl', 'dark:bg-slate-800', 'dark:border-slate-700');
        expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('renders composite card correctly with Header, Title, and Content', () => {
        render(
            <Card>
                <CardHeader>
                    <CardTitle>Title</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Main content</p>
                </CardContent>
            </Card>
        );

        const title = screen.getByText('Title');
        // H3 for card titles per typography specs mapping
        expect(title.tagName).toBe('H3');
        expect(title).toHaveClass('text-2xl', 'font-medium');

        expect(screen.getByText('Main content')).toBeInTheDocument();
    });
});
