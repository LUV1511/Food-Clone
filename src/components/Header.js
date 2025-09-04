import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Header.css';


function Header({ isDarkMode, setIsDarkMode, cart }) {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <header
      className={`navbar navbar-expand-lg px-3 py-2 logo`}
    >
      <div className="container-fluid">
        {/* Logo */}
        <a className="navbar-brand fw-bold" href="#">
          Swiggy
        </a>

        {/* Right-side content */}
        <div className="d-flex align-items-center ms-auto gap-3 flex-wrap">
          {/* Cart Summary */}
          <div className="text-nowrap">
            <span className="badge bg-secondary">
              Cart: {totalItems} items | ₹{totalPrice}
            </span>
          </div>

          {/* Toggle Button */}
         
        </div>
      </div>
    </header>
  );
}

export default Header;
