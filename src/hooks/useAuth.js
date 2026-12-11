import { useState, useEffect } from 'react';

const AUTH_STORAGE_KEY = 'smash_dash_user';

export const ROLES = {
  CUSTOMER: 'customer',
  COURIER: 'courier',
  ADMIN: 'admin',
};

export const DEMO_USERS = {
  customer: {
    id: 'usr-customer-1',
    name: 'Alex Client',
    email: 'client@smash.ua',
    role: ROLES.CUSTOMER,
  },
  courier: {
    id: 'usr-courier-1',
    name: 'Max Courier',
    email: 'courier@smash.ua',
    role: ROLES.COURIER,
  },
  admin: {
    id: 'usr-admin-1',
    name: 'Boss Admin',
    email: 'admin@smash.ua',
    role: ROLES.ADMIN,
  },
};

export function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  const login = ({ email }) => {
    const normalized = email.trim().toLowerCase();
    if (normalized === DEMO_USERS.admin.email) {
      setUser(DEMO_USERS.admin);
      return;
    }
    if (normalized === DEMO_USERS.courier.email) {
      setUser(DEMO_USERS.courier);
      return;
    }
    setUser({
      id: `usr-${Date.now()}`,
      name: normalized.split('@')[0],
      email: normalized,
      role: ROLES.CUSTOMER,
    });
  };

  const register = ({ name, email }) => {
    setUser({
      id: `usr-${Date.now()}`,
      name: name.trim() || email.split('@')[0],
      email: email.trim().toLowerCase(),
      role: ROLES.CUSTOMER,
    });
  };

  const loginAsDemo = (role) => {
    if (DEMO_USERS[role]) {
      setUser(DEMO_USERS[role]);
    }
  };

  const logout = () => setUser(null);

  return {
    user,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === ROLES.ADMIN,
    isCourier: user?.role === ROLES.COURIER,
    login,
    register,
    loginAsDemo,
    logout,
  };
}
