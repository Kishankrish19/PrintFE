import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getProductById } from '../../api/products';
import { addCartItem } from '../../api/cart';
import { addWishlistItem } from '../../api/wishlist';
import { useSeo } from '../../hooks/useSeo';
import { formatCurrency } from '../../utils/format';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { ReviewForm } from '../../components/ReviewForm';

export default function ProductDetailsPage() {
  const { productId } = useParams<{ productId: string }>();
  const [quantity, setQuantity] = useState(1);
  const productState = useFetch(() => getProductById(productId ?? ''), [productId]);
  const variantOptions = productState.data?.variants ?? [];
  const selectedVariant = useMemo(() => variantOptions[0] ?? null, [variantOptions]);

  useSeo({
    title: `${productState.data?.name ?? 'Product'} | Printing3D Studio`,
    description: productState.data?.description ?? 'Explore product details and secure checkout for premium 3D printing items.',
    url: window.location.href,
  });

  async function handleCart() {
    if (!selectedVariant) return;
    await addCartItem({ variant_id: selectedVariant.id, quantity });
    window.location.href = '/cart';
  }

  async function handleWishlist() {
    if (!productState.data) return;
    await addWishlistItem({ product_id: productState.data.id });
  }

  if (productState.loading) {
    return <p className="page-content">Loading product details…</p>;
  }

  if (productState.error || !productState.data) {
    return <p className="page-content status-error">Unable to load product.</p>;
  }

  return (
    <div className="page-content">
      <section className="product-details">
        <div className="product-gallery">
          <img src={productState.data.thumbnailUrl || '/assets/product-placeholder.png'} alt={productState.data.name} />
        </div>
        <div className="product-summary">
          <span className="eyebrow">{productState.data.category?.name ?? 'Product'}</span>
          <h1>{productState.data.name}</h1>
          <p className="product-price">{formatCurrency(selectedVariant?.price)}</p>
          <p>{productState.data.description}</p>
          <div className="product-controls">
            <label className="field">
              <span className="field-label">Quantity</span>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
                className="field-input"
              />
            </label>
            <div className="button-group">
              <Button onClick={handleCart}>Add to cart</Button>
              <Button variant="secondary" onClick={handleWishlist}>
                Add to wishlist
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <Card>
          <h2>Product details</h2>
          <div className="product-meta">
            <div>
              <strong>SKU</strong>
              <span>{selectedVariant?.sku ?? 'N/A'}</span>
            </div>
            <div>
              <strong>Material</strong>
              <span>{selectedVariant?.materialType ?? 'Standard'}</span>
            </div>
            <div>
              <strong>Stock</strong>
              <span>{selectedVariant?.stock ?? 'Limited'}</span>
            </div>
          </div>
        </Card>
      </section>
      <ReviewForm productId={productState.data.id} />
    </div>
  );
}
