import type { Product } from '../../types/product';
import '../../styles/product-card.css';

const priceFormatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const cardClassName = ['product-card', product.featured ? 'product-card--featured' : '']
        .filter(Boolean)
        .join(' ');

    const badgeClassName = [
        'product-card__badge',
        product.inStock ? 'product-card__badge--in-stock' : 'product-card__badge--out-of-stock',
    ].join(' ');

    return (
        <article className={cardClassName}>
            {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.name} className="product-card__image" />
            ) : (
                <div
                    className="product-card__image product-card__image--placeholder"
                    aria-hidden="true"
                />
            )}
            <span className={badgeClassName}>{product.inStock ? 'En stock' : 'Agotado'}</span>
            <h2 className="product-card__title">{product.name}</h2>
            <p className="product-card__price">{priceFormatter.format(product.price)}</p>
        </article>
    );
}
