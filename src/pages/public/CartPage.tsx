import { useMemo } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getCart, removeCartItem, clearCart } from '../../api/cart';
import { useSeo } from '../../hooks/useSeo';
import { formatCurrency } from '../../utils/format';
import { Button } from '../../components/ui/Button';

export default function CartPage() {
  const cartState = useFetch(getCart, []);

  const subtotal = useMemo(() => {
    return cartState.data?.reduce((sum, item) => sum + (item.priceAtTime ?? 0) * (item.quantity ?? 0), 0) ?? 0;
  }, [cartState.data]);

  useSeo({
    title: 'Cart | Printing3D Studio',
    description: 'Review your 3D printing cart and prepare to checkout with a clean, calm purchase flow.',
    url: window.location.href,
  });

  async function handleRemove(itemId: string) {
    await removeCartItem(itemId);
    window.location.reload();
  }

  async function handleClear() {
    await clearCart();
    window.location.reload();
  }

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Cart</span>
          <h1>Your order review</h1>
        </div>
        {cartState.loading ? (
          <p>Loading cart items…</p>
        ) : cartState.error ? (
          <p className="status-error">{cartState.error}</p>
        ) : cartState.data?.length === 0 ? (
          <div className="empty-state-card">
            <p className="eyebrow">No items in cart</p>
            <h2>Your cart is empty.</h2>
            <p>Add a product and continue to checkout.</p>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cartState.data?.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div>
                    <p className="eyebrow">{item.variant?.variantName ?? 'Variant'}</p>
                    <h3>{item.variant?.sku ?? 'SKU available on product page'}</h3>
                    <p>{item.quantity} × {formatCurrency(item.priceAtTime)}</p>
                  </div>
                  <button type="button" className="button button--ghost button--small" onClick={() => handleRemove(item.id)}>
                    Remove
                  </button>
                </article>
              ))}
            </div>
            <aside className="cart-summary-card">
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>{formatCurrency(subtotal)}</strong>
              </div>
              <div className="summary-row">
                <span>Delivery</span>
                <strong>{formatCurrency(subtotal > 0 ? 9.99 : 0)}</strong>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <strong>{formatCurrency(subtotal > 0 ? subtotal + 9.99 : 0)}</strong>
              </div>
              <div className="summary-actions">
                <Button onClick={() => (window.location.href = '/checkout')}>Proceed to checkout</Button>
                <Button variant="secondary" onClick={handleClear}>Clear cart</Button>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
