import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToVendorOrders, updateOrderStatus, STATUSES } from '../services/orders.js'

function VendorOrders({ ownerUid }) {
  const { data: orders } = useSubscription(subscribeToVendorOrders, [ownerUid], [])
  const active = orders.filter((o) => o.status !== 'Collected')

  return (
    <div className="card">
      <h3>Incoming orders ({active.length})</h3>
      <ul className="cart-list">
        {active.map((order) => {
          // TODO 3: const next = the status AFTER order.status in STATUSES
          // Hint: STATUSES[STATUSES.indexOf(order.status) + 1]
          const next = STATUSES[STATUSES.indexOf(order.status) + 1]
          return (
            <li key={order.id} className="cart-line">
              <p className="cart-name">
                {order.studentName} · {order.pickupTime}
              </p>
              <p className="muted">
                {order.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
              </p>
              {/* Week 7 personal feature (Digit 7): show item notes on vendor dashboard */}
              {/* MATRIC NUMBER ASSIGNMENT (Digit 7): Show each line's note on the vendor dashboard */}
              {order.items.some((i) => i.note) && (
                <ul className="muted" style={{ margin: '0.25rem 0', paddingLeft: '1.25rem', fontSize: '0.85rem' }}>
                  {order.items
                    .filter((i) => i.note)
                    .map((i) => (
                      <li key={i.itemId}>
                        Note ({i.name}): {i.note}
                      </li>
                    ))}
                </ul>
              )}
              <p className="tag">{order.status}</p>
              {next && (
                <button
                  className="btn btn-small"
                  onClick={() => updateOrderStatus(order.id, next)}
                >
                  Mark {next}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default VendorOrders