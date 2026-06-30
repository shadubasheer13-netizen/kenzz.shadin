import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/home';
import LoginPage from './pages/login';
import RegisterPage from './pages/register';
import CartPage from './pages/cart';
import DetailesPage from './pages/detailes';
import CheckoutPage from './pages/checkout';
import OrdersPage from './pages/orders';
import AdminPage from './pages/admin';
import AdminUsers from './pages/AdminUsersPage';
import AdminDashPage from './pages/AdminDash';
import ProtuctedRoute from './components/ProtuctedRoute';
import ProfilePage from './pages/Profile';

function App() {
  return (
   <div> 
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/cart" element={<CartPage/>} /> 
        <Route path="/detailes/:id" element={<DetailesPage/>} />
        <Route path="/checkout" element={<CheckoutPage/>} />
        <Route path="/orders" element={<OrdersPage/>} />
        <Route path="/admin" element={<ProtuctedRoute><AdminPage/></ProtuctedRoute>} />
        <Route path="/AdminUsersPage" element={<ProtuctedRoute><AdminUsers/></ProtuctedRoute>} />
        <Route path="/AdminDash" element={<ProtuctedRoute><AdminDashPage/></ProtuctedRoute>} />
        <Route path="/Profile" element={<ProfilePage/>} />
      </Routes>
    </BrowserRouter>
    
    
    
    </div>
  );
}

export default App
