import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import { CartProvider } from './context/CartContext';
import CourseDetailPage from './pages/CourseDetailPage';
import CartPage from './pages/CartPage';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailed from './pages/PaymentFailed';
import VietQRPaymentPage from './pages/VietQRPaymentPage';
import CoursesPage from './pages/CoursesPage';
import AboutPage from './pages/AboutPage';
import ProfilePage from './pages/ProfilePage';
import ChatBot from './components/ChatBot';
import Footer from './components/Footer';

import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MyCoursesPage from './pages/MyCoursesPage';
import OrderHistory from './pages/OrderHistory';
import BearTransition from './components/BearTransition';
import { useState } from 'react';

// Admin Pages
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOrders from './pages/admin/AdminOrders';
import AdminProducts from './pages/admin/AdminProducts';
import AdminUsers from './pages/admin/AdminUsers';
import AdminMessages from './pages/admin/AdminMessages';
import AdminSettings from './pages/admin/AdminSettings';

function App() {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const triggerTransition = (callback) => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (callback) callback();
    }, 1000); // Trigger callback halfway through
    setTimeout(() => {
      setIsTransitioning(false);
    }, 2500);
  };

  return (
    <AuthProvider triggerTransition={triggerTransition}>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <Toaster position="top-center" />
            <Navbar />
            <main>
              <Routes>
                {/* User Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/my-courses" element={<MyCoursesPage />} />
                <Route path="/order-history" element={<OrderHistory />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/course/:id" element={<CourseDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/payment/vietqr" element={<VietQRPaymentPage />} />
                <Route path="/payment/success" element={<PaymentSuccess />} />
                <Route path="/payment/failed" element={<PaymentFailed />} />

                {/* Admin Routes */}
                <Route path="/admin/*" element={
                  <AdminLayout>
                    <Routes>
                      <Route path="/" element={<AdminDashboard />} />
                      <Route path="/orders" element={<AdminOrders />} />
                      <Route path="/products" element={<AdminProducts />} />
                      <Route path="/users" element={<AdminUsers />} />
                      <Route path="/messages" element={<AdminMessages />} />
                      <Route path="/settings" element={<AdminSettings />} />
                    </Routes>
                  </AdminLayout>
                } />
              </Routes>
            </main>
            <Footer />
            <ChatBot />
            <BearTransition isActive={isTransitioning} />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
