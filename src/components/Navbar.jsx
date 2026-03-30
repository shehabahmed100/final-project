import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // استيراد useCart
import { useAdminAuth } from '../context/AdminAuthContext';

function Navbar() {
  const { cartItems } = useCart();
  const { isAdminAuthenticated, logout } = useAdminAuth();
  const navigate = useNavigate();
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          all for you
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                الرئيسية
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">
                المنتجات
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to={isAdminAuthenticated ? '/admin' : '/admin/login'}>
                الادمن
              </Link>
            </li>
            {isAdminAuthenticated && (
              <li className="nav-item">
                <button
                  className="nav-link btn btn-link text-decoration-none text-light"
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                >
                  تسجيل خروج
                </button>
              </li>
            )}
            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                السلة {totalCartItems > 0 && <span className="badge bg-warning text-dark rounded-pill ms-1">{totalCartItems}</span>}
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/checkout">
                الدفع
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                عن المتجر
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                اتصل بنا
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;