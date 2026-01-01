import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../hooks/useCart';
import { createOrder } from '../services/orderService';
import { getImageUrl } from '../utils/constants';
import './Cart.css';

const Cart = () => {
  const { user } = useAuth();
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePlaceOrder = async () => {
    if (!shippingAddress.trim()) {
      setError('Please enter shipping address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const items = cart.map((item) => ({
        book: item.book._id,
        quantity: item.quantity,
      }));

      await createOrder({ items, shippingAddress });
      clearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'customer') {
    return <div className="error">Only customers can access cart</div>;
  }

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate('/books')} className="btn-primary">
          Browse Books
        </button>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-container">
        <h2>Shopping Cart</h2>
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.book._id} className="cart-item">
                <div className="item-image">
                  {item.book.image ? (
                    <img src={getImageUrl(item.book.image)} alt={item.book.title} />
                  ) : (
                    <div className="placeholder">📖</div>
                  )}
                </div>
                <div className="item-info">
                  <h3>{item.book.title}</h3>
                  <p>by {item.book.author}</p>
                  <p className="item-price">${item.book.price}</p>
                </div>
                <div className="item-quantity">
                  <label>Qty:</label>
                  <input
                    type="number"
                    min="1"
                    max={item.book.stock}
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.book._id, parseInt(e.target.value) || 1)}
                  />
                </div>
                <div className="item-total">
                  ${(item.book.price * item.quantity).toFixed(2)}
                </div>
                <button
                  onClick={() => removeFromCart(item.book._id)}
                  className="btn-remove"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="shipping-address">
              <label>Shipping Address</label>
              <textarea
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="Enter your shipping address"
                rows="3"
              />
            </div>
            {error && <div className="error-message">{error}</div>}
            <button
              onClick={handlePlaceOrder}
              className="btn-place-order"
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

