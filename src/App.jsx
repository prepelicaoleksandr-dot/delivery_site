import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { useOrders } from './hooks/useOrders';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import AuthModal from './components/AuthModal/AuthModal.jsx';
import HomePage from './pages/HomePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const auth = useAuth();
  const { orders, updateOrderStatus } = useOrders();

  return (
    <div className="app">
      <div className={isHomePage ? 'hero-section' : ''}>
        <Header
          cartCount={2}
          user={auth.user}
          isDark={!isHomePage}
          onOpenAuth={() => setIsAuthOpen(true)}
        />

        {isHomePage && (
          <Routes>
            <Route path="/" element={<HomePage />} />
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
    </div>
  );
}

export default App;
