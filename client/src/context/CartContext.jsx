import { createContext, useState, useEffect, useContext } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

export const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState(() => {
    // Load from local storage initially
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : { items: [] };
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      const fetchCart = async () => {
        try {
          const { data } = await axiosInstance.get('/cart');
          if (data.data) {
            setCart(data.data);
          }
        } catch (error) {
          console.error('Error fetching cart', error);
        }
      };
      fetchCart();
    }
  }, [user]);

  const addToCart = async (product, quantity = 1, size = '', color = '') => {
    const newItem = {
      product: product._id,
      quantity,
      size,
      color,
      priceAtAdd: product.price,
      productDetails: product // store details locally for UI
    };
    
    setCart((prevCart) => {
      const existingItemIndex = prevCart.items.findIndex(
        item => item.product === product._id && item.size === size && item.color === color
      );
      
      const newItems = [...prevCart.items];
      if (existingItemIndex >= 0) {
        newItems[existingItemIndex].quantity += quantity;
      } else {
        newItems.push(newItem);
      }
      return { ...prevCart, items: newItems };
    });
    
    toast.success(`${product.name} added to cart`);
    
    // If logged in, sync with backend (simulate API call for now)
    if (user) {
      // await axiosInstance.post('/cart/add', newItem);
    }
  };

  const removeFromCart = (index) => {
    setCart((prevCart) => {
      const newItems = [...prevCart.items];
      newItems.splice(index, 1);
      return { ...prevCart, items: newItems };
    });
  };
  
  const clearCart = () => {
    setCart({ items: [] });
  };

  const cartTotal = cart.items.reduce((total, item) => total + (item.priceAtAdd * item.quantity), 0);
  const cartCount = cart.items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};
