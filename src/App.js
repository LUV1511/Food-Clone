
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; // Only keep what's necessary here

import menus from './data';
import Header from './components/Header';
import MenuList from './components/MenuList';
import MenuItems from './components/MenuItems';
import Cart from './components/Cart';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState(menus[0]);
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === item.id);
      if (existing) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) =>
      prevCart
        .map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  return (
    <div className={isDarkMode ? 'bg-dark text-white min-vh-100' : 'bg-white text-dark min-vh-100'}>
      {/* Header */}
      <Header
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        cart={cart}
      />

      {/* Main Layout */}
      <div className="container-fluid mt-4">
        <div className="row">
          {/* Sidebar - MenuList */}
          <div className="col-12 col-md-2 mb-2">
            <MenuList
              menus={menus}
              selectedMenu={selectedMenu}
              setSelectedMenu={setSelectedMenu}
            />
          </div>

          {/* Menu Items */}
          <div className="col-12 col-md-6 mb-4 ">
            <MenuItems
              selectedMenu={selectedMenu}
              addToCart={addToCart}
               isDarkMode={isDarkMode} 
            />
          </div>

          {/* Cart */}
          <div className="col-12 col-md-3 mb-4">
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              addToCart={addToCart}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
