import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (user) {
      const stored = JSON.parse(localStorage.getItem(`favorites_${user.email}`)) || [];
      setFavorites(stored);
    } else {
      setFavorites([]);
    }
  }, [user]);

  const toggleFavorite = (recipe) => {
    if (!user) return;
    let newFavs;
    if (favorites.some(f => f.idMeal === recipe.idMeal)) {
      newFavs = favorites.filter(f => f.idMeal !== recipe.idMeal);
    } else {
      newFavs = [...favorites, recipe];
    }
    setFavorites(newFavs);
    localStorage.setItem(`favorites_${user.email}`, JSON.stringify(newFavs));
  };

  const isFavorite = (id) => favorites.some(f => f.idMeal === id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};


