
import React from 'react';
import './Cart.css';

function Cart({ cart, removeFromCart, addToCart }) {
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <img src={item.image} alt={item.alt} />
                <div>
                  <strong>{item.name}</strong> <br />
                  ₹{item.price} x {item.quantity}
                </div>
              </div>
              <div>
                <button onClick={() => removeFromCart(item.id)}>-</button>
                <button onClick={() => addToCart(item)}>+</button>
              </div>
            </div>
          ))}
          <hr />
          <h3>Total: ₹{totalPrice}</h3>
          <button onClick={() => alert('Order placed!')}>Place Order</button>
        </div>
      )}
    </div>
  );
}

export default Cart;

















