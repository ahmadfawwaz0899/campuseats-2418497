import { useMyOrders } from '../hooks/useMyOrders.js'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export default function OrdersPage() {
  const { orders, loading, error } = useMyOrders()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (orders.length === 0) return <p className="muted">No orders yet.</p>

  return (
    <section>
      <h2 className="section-title">My orders</h2>
      <p className="muted">Status updates appear here live.</p>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">{order.vendorName} · pickup {order.pickupTime}</p>
            <p className="muted">{order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>

            {/* MATRIC NUMBER ASSIGNMENT (Digit 7): Display saved item notes from Firestore */}
            {order.items.some((i) => i.note) && (
              <ul className="muted" style={{ margin: '0.25rem 0 0.5rem', paddingLeft: '1.25rem', fontSize: '0.9rem' }}>
                {order.items
                  .filter((i) => i.note)
                  .map((i) => (
                    <li key={i.itemId}>
                      {i.name}: {i.note}
                    </li>
                  ))}
              </ul>
            )}

            <p className="muted">
              Placed {order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'}
            </p>
            <p className="price">RM {order.total.toFixed(2)}</p>
            <OrderStatus status={order.status} />
            {order.status === 'Received' && <OrderActions order={order} />}
          </li>
        ))}
      </ul>
    </section>
  )
}