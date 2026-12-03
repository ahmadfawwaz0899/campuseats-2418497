import { useState } from 'react'
import { changePickupTime, cancelOrder } from '../services/orders.js'

function OrderActions({ order }) {
  const [time, setTime] = useState(order.pickupTime)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSaveTime(event) {
    event.preventDefault()
    if (time < '07:00' || time > '22:00') {
      setError('Pickup time must be between 07:00 and 22:00.')
      return
    }
    setBusy(true)
    setError('')
    try {
      await changePickupTime(order.id, time)
    } catch (err) {
      setError(`Could not update time: ${err.message}`)
    } finally {
      setBusy(false)
    }
  }

  async function handleCancel() {
    setBusy(true)
    setError('')
    try {
      await cancelOrder(order.id)
    } catch (err) {
      setError(`Could not cancel order: ${err.message}`)
      setBusy(false)
    }
  }

  return (
    <div className="order-actions">
      <form onSubmit={handleSaveTime} className="order-actions">
        <label htmlFor={`pickup-${order.id}`} className="muted">Change pickup:</label>
        <input
          id={`pickup-${order.id}`}
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          disabled={busy}
        />
        <button type="submit" className="btn btn-small" disabled={busy || time === order.pickupTime}>
          Save time
        </button>
        <button type="button" className="link danger" onClick={handleCancel} disabled={busy}>
          Cancel order
        </button>
      </form>
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  )
}

export default OrderActions