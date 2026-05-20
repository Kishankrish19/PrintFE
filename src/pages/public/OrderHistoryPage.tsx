import { useFetch } from '../../hooks/useFetch';
import { getOrderHistory } from '../../api/orders';
import { useSeo } from '../../hooks/useSeo';
import { OrderHistoryTable } from '../../components/OrderHistoryTable';

export default function OrderHistoryPage() {
  const ordersState = useFetch(getOrderHistory, []);

  useSeo({
    title: 'Order history | Printing3D Studio',
    description: 'Review all past orders and track your shipments from a calm, performant order history page.',
    url: window.location.href,
  });

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Orders</span>
          <h1>Order history</h1>
        </div>
        {ordersState.loading ? (
          <p>Loading orders…</p>
        ) : ordersState.error ? (
          <p className="status-error">{ordersState.error}</p>
        ) : (
          <OrderHistoryTable orders={ordersState.data ?? []} />
        )}
      </section>
    </div>
  );
}
