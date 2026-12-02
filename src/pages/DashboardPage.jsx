import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMyVendors, setVendorOpen } from '../services/vendors.js'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading } from '../components/Status.jsx'

function DashboardPage() {
  const { user } = useAuth()
  const { data: myVendors, loading } = useSubscription(subscribeToMyVendors, [user?.uid], [])

  if (loading) return <Loading />
  if (myVendors.length === 0) {
    return (
      <p className="muted">
        You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.
      </p>
    )
  }

  return (
    <section>
      <VendorOrders ownerUid={user.uid} />
      {myVendors.map((vendor) => (
        <div key={vendor.id} style={{ marginTop: '2rem' }}>
          <h2 className="section-title">{vendor.name} dashboard</h2>
          <label>
            <input
              type="checkbox"
              checked={vendor.isOpen}
              onChange={(e) => setVendorOpen(vendor.id, e.target.checked)}
            />{' '}
            Open now
          </label>
          <MenuManager vendorId={vendor.id} />
        </div>
      ))}
    </section>
  )
}

export default DashboardPage