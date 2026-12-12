import { useState, useCallback } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { useOrders } from './hooks/useOrders';
import { useCart } from './hooks/useCart';
import { useMenu } from './hooks/useMenu';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import AuthModal from './components/AuthModal/AuthModal.jsx';
import CartDrawer from './components/CartDrawer/CartDrawer.jsx';
import CartToast from './components/CartToast/CartToast.jsx';
import HomePage from './pages/HomePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const auth = useAuth();
  const { orders, addOrder, updateOrderStatus } = useOrders();
  const cart = useCart();
  const menu = useMenu();

  const handleAddToCart = useCallback(
    (product, { silent = false } = {}) => {
      if (!product) return;
      const existingInCart = cart.items.find((item) => item.id === product.id);
      const nextCartQty = (existingInCart ? existingInCart.quantity : 0) + 1;

      cart.addItem(product);

      if (!silent) {
        setToasts((prev) => {
          const withoutCurrent = prev.filter((t) => t.id !== product.id);
          const nextToast = {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            cartQty: nextCartQty,
            timestamp: Date.now(),
          };
          return [...withoutCurrent, nextToast].slice(-4);
        });
      }
    },
    [cart]
  );

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearToasts = useCallback(() => setToasts([]), []);

  return (
    <div className="app">
      <div className={isHomePage ? 'hero-section' : ''}>
        <Header
          cartCount={cart.totalCount}
          user={auth.user}
          isDark={!isHomePage}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenCart={() => {
            clearToasts();
            setIsCartOpen(true);
          }}
        />

        {isHomePage && (
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  menuItems={menu.menuItems}
                  onAddToCart={handleAddToCart}
                  onOpenCart={() => {
                    clearToasts();
                    setIsCartOpen(true);
                  }}
                />
              }
            />
          </Routes>
        )}
      </div>

      {!isHomePage && (
        <main>
          <Routes>
            <Route
              path="/dashboard"
              element={
                <DashboardPage
                  user={auth.user}
                  orders={orders}
                  onUpdateStatus={updateOrderStatus}
                  onLogout={auth.logout}
                  menu={menu}
                />
              }
            />
          </Routes>
        </main>
      )}

      <Footer />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={auth.login}
        onRegister={auth.register}
        onLoginAsDemo={auth.loginAsDemo}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        user={auth.user}
        onCheckout={addOrder}
        onOpenAuth={() => {
          setIsCartOpen(false);
          setIsAuthOpen(true);
        }}
      />

      <CartToast
        toasts={toasts}
        onRemove={removeToast}
        onClearAll={clearToasts}
        onOpenCart={() => setIsCartOpen(true)}
      />
    </div>
  );
}

export default App;
