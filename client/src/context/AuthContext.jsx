import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const API_URL = 'http://localhost:5000/api/auth';

export const AuthProvider = ({ children, triggerTransition }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        if (storedUser && token) {
            setUser(JSON.parse(storedUser));
            // Set default authorization header
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
        setLoading(false);
    }, []);

    const login = async (userData) => {
        try {
            const response = await axios.post(`${API_URL}/login`, userData);
            const { token, ...userInfo } = response.data;

            setUser(userInfo);
            localStorage.setItem('user', JSON.stringify(userInfo));
            localStorage.setItem('token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['Authorization'];
    };

    const register = async (userData) => {
        try {
            const response = await axios.post(`${API_URL}/register`, userData);
            const { token, ...userInfo } = response.data;

            setUser(userInfo);
            localStorage.setItem('user', JSON.stringify(userInfo));
            localStorage.setItem('token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Registration failed'
            };
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register, loading, triggerTransition }}>
            {children}
        </AuthContext.Provider>
    );
};

