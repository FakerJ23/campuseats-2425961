import { Suspense, useMemo } from 'react'
import { Outlet, useParams, useSearchParams, Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useVendor } from '../hooks/useVendor.js'
import { useMyOrders } from '../hooks/useMyOrders.js'
import { useCart } from '../hooks/useCart.js'
import { filterMenuByCategory } from '../features.js'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import VendorCard from '../components/VendorCard.jsx'
import MenuItemCard from '../components/MenuItemCard.jsx'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

export function Layout() {
  return (
    <div className="app-layout">
      <Header />
      <main className="container">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export function HomePage() {
  const { vendors, loading, error, reload } = useVendors()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <section>
      <h2 className="section-title">Today's vendors</h2>
      <div className="grid">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  )
}

export function VendorPage() {
  const { id } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('cat') || 'All'
  const { vendor, menu, categories, loading, error } = useVendor(id, activeCategory)
  const { addToCart } = useCart()

  const items = useMemo(() => {
    if (!vendor) return []
    const filtered = filterMenuByCategory(menu, activeCategory)
    return filtered.map((item) => ({
      ...item,
      vendorName: vendor.name,
      vendorOwnerUid: vendor.ownerUid ?? null,
    }))
  }, [menu, activeCategory, vendor])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <div className="category-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setSearchParams(cat === 'All' ? {} : { cat })}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
        ))}
      </div>
    </section>
  )
}

export function OrdersPage() {
  const { orders, loading, error } = useMyOrders()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  if (orders.length === 0) {
    return (
      <section className="orders-page">
        <h2>My Orders</h2>
        <p className="muted">No orders placed yet.</p>
      </section>
    )
  }

  return (
    <section className="orders-page">
      <h2>My Orders</h2>
      <p className="muted">Status updates appear here live.</p>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">{order.vendorName} · pickup {order.pickupTime}</p>
            <p className="muted">
              {order.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
            </p>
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

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn">Back to Vendors</Link>
    </section>
  )
}