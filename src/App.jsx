import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { RequireAuth, RequireAdmin } from './components/ProtectedRoute';
import StorefrontLayout from './components/StorefrontLayout';
import AdminLayout from './components/AdminLayout';

import Home from './pages/storefront/Home';
import Shop from './pages/storefront/Shop';
import ProductDetail from './pages/storefront/ProductDetail';
import Cart from './pages/storefront/Cart';
import Checkout from './pages/storefront/Checkout';
import CheckoutConfirm from './pages/storefront/CheckoutConfirm';
import Login from './pages/storefront/Login';
import Register from './pages/storefront/Register';
import MyOrders from './pages/storefront/MyOrders';

import AdminOrders from './pages/admin/AdminOrders';
import AdminProducts from './pages/admin/AdminProducts';
import AdminProductForm from './pages/admin/AdminProductForm';
import AdminCategories from './pages/admin/AdminCategories';
import AdminPromotions from './pages/admin/AdminPromotions';

//newly added imports
import AdminSales from './pages/admin/AdminSales';
import AdminSuggestions from './pages/admin/AdminSuggestions';
import Suggestions from './pages/storefront/Suggestions';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Storefront */}
            <Route element={<StorefrontLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:slug" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/checkout/confirm" element={<CheckoutConfirm />} />

              <Route element={<RequireAuth />}>
                <Route path="/suggestions" element={<Suggestions />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/account/orders" element={<MyOrders />} />
              </Route>
            </Route>

            {/* Admin */}
            <Route element={<RequireAdmin />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="sales" element={<AdminSales />} />
                <Route path="suggestions" element={<AdminSuggestions />} />
                <Route index element={<AdminOrders />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="products/:productId" element={<AdminProductForm />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="promotions" element={<AdminPromotions />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
