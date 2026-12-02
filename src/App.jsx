// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router'
import { AuthProvider } from './context/AuthProvider.jsx'
import { CartProvider } from './context/CartProvider.jsx'
import CartPage from './components/CartPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import SeedPage from './pages/SeedPage.jsx'
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import RoleRoute from './components/RoleRoute.jsx'
import { Layout, HomePage, VendorPage, OrdersPage, NotFoundPage } from './pages/Pages.jsx'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="vendor/:id" element={<VendorPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />

              {/* Protected Routes (any logged-in user) */}
              <Route element={<ProtectedRoute />}>
                <Route path="cart" element={<CartPage />} />
                <Route path="orders" element={<OrdersPage />} />
                <Route path="become-vendor" element={<BecomeVendorPage />} />
              </Route>

              {/* Vendor-only Routes */}
              <Route element={<RoleRoute roles={['vendor']} />}>
                <Route path="dashboard" element={<DashboardPage />} />
              </Route>

              {/* Admin-only Routes */}
              <Route element={<RoleRoute roles={['admin']} />}>
                <Route path="admin" element={<AdminPage />} />
              </Route>
              {import.meta.env.DEV && (
                <Route element={<RoleRoute roles={['admin']} />}>
                  <Route path="seed" element={<SeedPage />} />
                </Route>
              )}

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App