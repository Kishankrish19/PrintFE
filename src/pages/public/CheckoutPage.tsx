import { useState, type FormEvent } from 'react';
import { useSeo } from '../../hooks/useSeo';
import { checkout } from '../../api/orders';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export default function CheckoutPage() {
    const [address, setAddress] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitted' | 'error'>('idle');
    const [error, setError] = useState<string | null>(null);

    useSeo({
        title: 'Checkout | Printing3D Studio',
        description: 'Complete your order with a premium checkout designed for speed and clarity.',
        url: window.location.href,
    });

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus('idle');
        setError(null);

        try {
            await checkout({ deliveryAddress: address });
            setStatus('submitted');
        } catch (err) {
            setError('Unable to complete checkout. Please try again.');
            setStatus('error');
        }
    }

    return (
        <div className="page-content">
            <section className="section">
                <div className="section-header">
                    <span className="eyebrow">Checkout</span>
                    <h1>Secure your order</h1>
                </div>

                {status === 'submitted' ? (
                    <div className="empty-state-card">
                        <p className="eyebrow">Order complete</p>
                        <h2>Your order is on the way.</h2>
                        <p>We will email you confirmation shortly.</p>
                        <a className="button" href="/orders">
                            View order history
                        </a>
                    </div>
                ) : (
                    <form className="checkout-form" onSubmit={handleSubmit}>
                        <Input
                            label="Delivery address"
                            placeholder="Enter your shipping address"
                            value={address}
                            onChange={(event) => setAddress(event.target.value)}
                            required
                        />
                        <div className="form-footer">
                            <Button type="submit">Place order</Button>
                            <Button variant="secondary" type="button" onClick={() => (window.location.href = '/cart')}>
                                Return to cart
                            </Button>
                        </div>
                        {status === 'error' && <p className="status-error">{error}</p>}
                    </form>
                )}
            </section>
        </div>
    );
}
