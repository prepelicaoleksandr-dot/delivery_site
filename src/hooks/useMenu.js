import { useState, useEffect } from 'react';
import { MENU_ITEMS } from '../data/menuData';

const MENU_STORAGE_KEY = 'smash_dash_menu';

const normalizeMenu = (items) =>
  items.map((item) => ({
    isAvailable: true,
    isHot: false,
    rating: 5,
    oldPrice: null,
    ...item,
  }));

export function useMenu() {
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem(MENU_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return normalizeMenu(parsed);
        }
      }
    } catch {
      // Fallback к начальным данным
    }
    return normalizeMenu(MENU_ITEMS);
  });

  useEffect(() => {
    localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menuItems));
  }, [menuItems]);

  const addDish = (dishData) => {
    const newDish = {
      id: `${dishData.category}-${Date.now()}`,
      category: dishData.category || 'burgers',
      title: dishData.title.trim(),
      rating: Number(dishData.rating) || 5,
      oldPrice: dishData.oldPrice ? Number(dishData.oldPrice) : null,
      price: Number(dishData.price) || 0,
      isHot: Boolean(dishData.isHot),
      isAvailable: dishData.isAvailable !== false,
      image: dishData.image?.trim() || '/images/hero-burger.png',
    };
    setMenuItems((prev) => [newDish, ...prev]);
    return newDish;
  };

  const updateDish = (id, updates) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteDish = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const resetMenu = () => {
    const initial = normalizeMenu(MENU_ITEMS);
    setMenuItems(initial);
    localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(initial));
  };

  return {
    menuItems,
    addDish,
    updateDish,
    deleteDish,
    resetMenu,
  };
}
