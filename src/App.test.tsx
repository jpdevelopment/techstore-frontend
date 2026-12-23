import { render, screen } from '@testing-library/react';
import { it, expect } from 'vitest';
import App from './App';

import { mockProducts } from './features/products/mock-products';

it('muestra una tarjeta por cada producto', () => {
    render(<App />);

    expect(screen.getAllByRole('article')).toHaveLength(mockProducts.length);
});
