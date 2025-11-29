import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ShopProvider, useShop } from './context/ShopContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartSummary } from './components/CartSummary';
import { Background3D } from './components/Background3D';
import { AdminLayout } from './components/AdminLayout';
import { Home } from './pages/Home';
import { ProductDetails } from './pages/ProductDetails';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { AdminLogin } from './pages/admin/AdminLogin';
import { Dashboard } from './pages/admin/Dashboard';
import { ProductManager } from './pages/admin/ProductManager';
import { OrderManager } from './pages/admin/OrderManager';

// Protected Route Component
function ProtectedAdminRoute({ children }) {
  const { isAdmin, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  
  return isAdmin ? children : <Navigate to="/admin/login" />;
}

function AppContent() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartCount } = useShop();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="app">
      <Background3D />
      <Toaster position="bottom-right" />
      
      {/* Header - Only show on non-admin routes */}
      {!isAdminRoute && (
        <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      )}
      
      {/* Main Content */}
      <Routes>
        {/* Admin Routes - Must come before wildcard */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<ProductManager />} />
          <Route path="orders" element={<OrderManager />} />
        </Route>

        {/* User Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* Footer - Only show on non-admin routes */}
      {!isAdminRoute && <Footer />}
      
      {/* Cart Summary - Only show on non-admin routes */}
      {!isAdminRoute && (
        <CartSummary 
          cartItems={cart} 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ShopProvider>
          <Router>
            <AppContent />
          </Router>
        </ShopProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
