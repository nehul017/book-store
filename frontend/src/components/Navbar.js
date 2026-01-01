import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../hooks/useCart';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          📚 BookStore
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/books" className="nav-link">Books</Link>
          
          {user ? (
            <>
              {user.role === 'customer' && (
                <Link to="/cart" className="nav-link">
                  Cart ({getTotalItems()})
                </Link>
              )}
              {user.role === 'customer' && (
                <Link to="/orders" className="nav-link">My Orders</Link>
              )}
              {user.role === 'seller' && (
                <Link to="/my-books" className="nav-link">My Books</Link>
              )}
              {user.role === 'seller' && (
                <Link to="/sales" className="nav-link">Sales</Link>
              )}
              {user.role === 'admin' && (
                <div className="admin-dropdown">
                  <span className="nav-link admin-toggle">Admin ▼</span>
                  <div className="admin-menu">
                    <Link to="/admin/users" className="admin-menu-item">Users</Link>
                    <Link to="/admin/categories" className="admin-menu-item">Categories</Link>
                  </div>
                </div>
              )}
              <div className="user-menu">
                <span className="user-name">{user.name}</span>
                <button onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

