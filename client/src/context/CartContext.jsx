import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (course) => {
        setCartItems(prev => {
            if (prev.find(item => item._id === course._id)) return prev;
            return [...prev, course];
        });
    };

    const removeFromCart = (courseId) => {
        setCartItems(prev => prev.filter(item => item._id !== courseId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const total = cartItems.reduce((acc, item) => acc + item.price, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, total }}>
            {children}
        </CartContext.Provider>
    );
};
