import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ProductCard } from './ProductCard';
import type { Product } from '../../types/product';

const baseProduct: Product = {
    id: '1',
    name: 'Auriculares Pro',
    price: 89.99,
    imageUrl: 'https://example.com/auriculares.jpg',
    inStock: true,
};

describe('ProductCard', () => {
    it('muestra el nombre y el precio formateado en euros', () => {
        render(<ProductCard product={baseProduct} />);

        expect(screen.getByRole('heading', { name: 'Auriculares Pro' })).toBeInTheDocument();
        expect(screen.getByText(/89,99/)).toBeInTheDocument();
    });

    it('muestra la imagen con su texto alternativo cuando hay URL', () => {
        render(<ProductCard product={baseProduct} />);

        expect(screen.getByRole('img', { name: 'Auriculares Pro' })).toHaveAttribute(
            'src',
            baseProduct.imageUrl,
        );
    });

    it('no renderiza ninguna imagen cuando no hay URL', () => {
        render(<ProductCard product={{ ...baseProduct, imageUrl: '' }} />);

        expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });

    it('indica que el producto está en stock', () => {
        render(<ProductCard product={baseProduct} />);

        expect(screen.getByText('En stock')).toBeInTheDocument();
    });

    it('indica que el producto está agotado', () => {
        render(<ProductCard product={{ ...baseProduct, inStock: false }} />);

        expect(screen.getByText('Agotado')).toBeInTheDocument();
        expect(screen.queryByText('En stock')).not.toBeInTheDocument();
    });

    it('aplica el modificador de destacado solo cuando featured es true', () => {
        const { rerender } = render(<ProductCard product={baseProduct} />);
        expect(screen.getByRole('article')).not.toHaveClass('product-card--featured');

        rerender(<ProductCard product={{ ...baseProduct, featured: true }} />);
        expect(screen.getByRole('article')).toHaveClass('product-card--featured');
    });
});
