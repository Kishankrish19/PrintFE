import { OrderResponseDTO } from '../types';
import { formatCurrency, formatDate } from '../utils/format';

type Props = {
  orders: OrderResponseDTO[];
};

export function OrderHistoryTable({ orders }: Props) {
  if (!orders.length) {
    return <p className="empty-state">You have not placed any orders yet.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{formatDate(order.createdAt)}</td>
              <td>{order.orderStatus ?? 'Pending'}</td>
              <td>{formatCurrency(order.totalAmount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
