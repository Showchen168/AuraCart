import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeToggle } from './ThemeToggle';
import { ThemeProvider } from 'next-themes';

// Mock next-intl
jest.mock('next-intl', () => ({
    useTranslations: () => jest.fn((key) => key),
}));

describe('ThemeToggle', () => {
    it('renders correctly and toggles theme', () => {
        render(
            <ThemeProvider>
                <ThemeToggle />
            </ThemeProvider>
        );

        const button = screen.getByRole('button', { name: /toggle theme/i });
        expect(button).toBeInTheDocument();

        fireEvent.click(button);
        fireEvent.click(button);
        fireEvent.click(button);
    });
});
