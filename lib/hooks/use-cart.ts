'use client';

import { useState, useEffect } from 'react';
import { CartItem, Item } from '@/lib/types';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart:', error);
        localStorage.removeItem('cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = (item: Item, quantity: number = 1) => {
    setItems(prevItems => {
      const existingIndex = prevItems.findIndex(cartItem => cartItem.item.id === item.id);
      
      if (existingIndex >= 0) {
        // Update existing item quantity
        const updatedItems = [...prevItems];
        const newQuantity = updatedItems[existingIndex].quantity + quantity;
        
        // Check stock constraints if stock tracking is enabled
        if (item.stock_qty !== null && newQuantity > item.stock_qty) {
          throw new Error('Insufficient stock');
        }
        
        updatedItems[existingIndex].quantity = newQuantity;
        return updatedItems;
      } else {
        // Add new item
        if (item.stock_qty !== null && quantity > item.stock_qty) {
          throw new Error('Insufficient stock');
        }
        
        return [...prevItems, { item, quantity }];
      }
    });
  };

  const updateItemQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    setItems(prevItems => {
      return prevItems.map(cartItem => {
        if (cartItem.item.id === itemId) {
          // Check stock constraints if stock tracking is enabled
          if (cartItem.item.stock_qty !== null && quantity > cartItem.item.stock_qty) {
            throw new Error('Insufficient stock');
          }
          
          return { ...cartItem, quantity };
        }
        return cartItem;
      });
    });
  };

  const removeItem = (itemId: string) => {
    setItems(prevItems => prevItems.filter(cartItem => cartItem.item.id !== itemId));
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('cart');
  };

  const getItemQuantity = (itemId: string): number => {
    const cartItem = items.find(item => item.item.id === itemId);
    return cartItem?.quantity || 0;
  };

  const getTotalItems = (): number => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = (): number => {
    return items.reduce((total, cartItem) => {
      const itemPrice = cartItem.item.price * (1 - cartItem.item.visible_discount_pct / 100);
      return total + (itemPrice * cartItem.quantity);
    }, 0);
  };

  return {
    items,
    addItem,
    updateItemQuantity,
    removeItem,
    clearCart,
    getItemQuantity,
    getTotalItems,
    getTotalPrice,
    isEmpty: items.length === 0,
  };
}