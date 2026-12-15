import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import '../Styling/Cart.css';

const API = 'https://francisomenya.alwaysdata.net';
const money = (n) => 'KES ' + Number(n).toLocaleString();

const Cart = () => {
  const { items, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn cart-primary">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-head">
        <h3 className="cart-title">Your cart <span>({cartCount} {cartCount === 1 ? 'item' : 'items'})</span></h3>
        <button className="cart-clear" onClick={clearCart}>Clear cart</button>
      </div>

      <div className="row">
        <div className="col-lg-8">
          {items.map(({ id, product, quantity }, i) => (
            <div className="cart-row" key={id} style={{ animationDelay: `${i * 0.07}s` }}>
              <img
                src={`${API}/static/images/${product.product_photo}`}
                alt={product.product_name}
                className="cart-img"
              />
              <div className="cart-info">
                <h5>{product.product_name}</h5>
                <p className="cart-unit">{money(product.product_cost)} each</p>
              </div>

              <div className="cart-qty">
                <button onClick={() => updateQuantity(id, quantity - 1)} disabled={quantity === 1} aria-label="Decrease quantity">−</button>
                <span>{quantity}</span>
                <button onClick={() => updateQuantity(id, quantity + 1)} aria-label="Increase quantity">+</button>
              </div>

              <div className="cart-line">{money(Number(product.product_cost) * quantity)}</div>

              <button className="cart-remove" onClick={() => removeFromCart(id)} aria-label={`Remove ${product.product_name}`}>✕</button>
            </div>
          ))}
        </div>

        <div className="col-lg-4">
          <div className="cart-summary">
            <h5>Order summary</h5>
            <div className="cart-sum-row"><span>Items</span><span>{cartCount}</span></div>
            <div className="cart-sum-row"><span>Subtotal</span><span>{money(cartTotal)}</span></div>
            <div className="cart-sum-row total"><span>Total</span><span>{money(cartTotal)}</span></div>
            <button
              className="btn cart-primary w-100"
              onClick={() => navigate('/mpesapayments', { state: { fromCart: true } })}
            >
              Checkout with M-Pesa
            </button>
            <Link to="/" className="cart-continue">← Continue shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
