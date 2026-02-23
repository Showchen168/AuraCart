import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button Component', () => {
    it('renders correctly with default props', () => {
        render(<Button>Click me</Button>);
        const button = screen.getByRole('button', { name: /click me/i });
        expect(button).toBeInTheDocument();

        // Default styles for primary variant
        expect(button).toHaveClass('bg-blue-600', 'text-white', 'rounded-lg');
    });

    it('renders outline variant correctly', () => {
        render(<Button variant="outline">Outline</Button>);
        const button = screen.getByRole('button', { name: /outline/i });
        expect(button).toHaveClass('border-blue-600', 'text-blue-600', 'bg-transparent');
    });

    it('handles click events', () => {
        const handleClick = jest.fn();
        render(<Button onClick={handleClick}>Clickable</Button>);

        const button = screen.getByRole('button', { name: /clickable/i });
        fireEvent.click(button);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('disables the button when disabled prop is passed', () => {
        const handleClick = jest.fn();
        render(<Button onClick={handleClick} disabled>Disabled</Button>);

        const button = screen.getByRole('button', { name: /disabled/i });
        expect(button).toBeDisabled();
        fireEvent.click(button);
        expect(handleClick).not.toHaveBeenCalled();
    });
});
