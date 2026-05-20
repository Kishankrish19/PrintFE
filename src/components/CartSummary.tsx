import { CartItemResponseDTO } from '../types';
import { formatCurrency } from '../utils/format';

type Props = {
    items: CartItemResponseDTO[];
};

export function CartSummary({ items }: Props) {
    const subtotal = items.reduce((sum, item) => sum + (item.priceAtTime ?? 0) * (item.quantity ?? 0), 0);
    const shipping = subtotal > 0 ? 9.99 : 0;
    const total = subtotal + shipping;

    return (
        <section className="cart-summary">
            <h2>Order summary</h2>
            <dl className="summary-grid">
                <div>
                    <dt>Subtotal</dt>
                    <dd>{formatCurrency(subtotal)}</dd>
                </div>
                <div>
                    <dt>Delivery</dt>
                    <dd>{shipping ? formatCurrency(shipping) : 'Free'}</dd>
                </div>
                <div className="summary-total">
                    <dt>Total</dt>
                    <dd>{formatCurrency(total)}</dd>
                </div>
            </dl>
            <p className="summary-note">Fast local shipping for premium 3D printing materials.</p>
        </section>
    );
}
