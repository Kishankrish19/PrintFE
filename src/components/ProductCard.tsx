import { ProductResponseDTO } from '../types';
import { Link } from 'react-router-dom';
import { formatCurrency, shortText } from '../utils/format';

type Props = {
    product: ProductResponseDTO;
};

export function ProductCard({ product }: Props) {
    const price = product.variants?.[0]?.price ?? 0;
    const label = product.category?.name ?? 'Product';

    return (
        <article className="product-card">
            <Link to={`/products/${product.id}`} className="product-card__image-link">
                <div className="product-card__image" style={{ backgroundImage: `url(${product.thumbnailUrl || ''})` }}>
                    {!product.thumbnailUrl && <div className="product-card__placeholder">Image unavailable</div>}
                </div>
            </Link>
            <div className="product-card__content">
                <span className="product-card__eyebrow">{label}</span>
                <h3 className="product-card__title">{product.name}</h3>
                <p className="product-card__description">{shortText(product.description ?? '', 100)}</p>
                <div className="product-card__footer">
                    <span className="product-card__price">{formatCurrency(price)}</span>
                    <Link to={`/products/${product.id}`} className="button button--ghost button--small">
                        View
                    </Link>
                </div>
            </div>
        </article>
    );
}
