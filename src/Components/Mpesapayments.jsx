import React, { useState } from 'react';
import axios from 'axios';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import '../Styling/Mpesapayments.css';

const API = 'https://francisomenya.alwaysdata.net';

const Mpesapayments = () => {
  // Either one product from "Buy now", or the whole cart from checkout
  const { state } = useLocation();
  const { items } = useCart();
  const orderItems = state?.product
    ? [{ product: state.product, quantity: 1 }]
    : state?.fromCart
    ? items
    : [];
  const total = orderItems.reduce(
    (sum, item) => sum + Number(item.product.product_cost) * item.quantity,
    0
  );

  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Turn 07XXXXXXXX or +2547XXXXXXXX into 2547XXXXXXXX, which Safaricom expects
  const formatPhone = (number) => {
    let n = number.replace(/\s+/g, '').replace('+', '');
    if (n.startsWith('0')) n = '254' + n.slice(1);
    return n;
  };

  const submit = async (e) => {
    e.preventDefault();

    const formatted = formatPhone(phone);
    if (!/^254[17]\d{8}$/.test(formatted)) {
      setError('Enter a valid Safaricom number, e.g. 0712345678');
      return;
    }

    setLoading(true);
    setSuccess('');
    setError('');

    try {
      // Flask reads request.form, so send FormData
      const data = new FormData();
      data.append('amount', Math.round(total));
      data.append('phone', formatted);

      const response = await axios.post(`${API}/api/mpesa_payment`, data);
      setSuccess(response.data.message);
      setPhone('');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Someone opened /mpesapayments directly without choosing a product
  if (orderItems.length === 0) {
    return (
      <div className="pay-page">
        <div className="pay-card pay-empty">
          <h3 className="pay-title">No product selected</h3>
          <p className="pay-subtitle">Choose a product to pay for first.</p>
          <Link to="/" className="btn pay-btn w-100">Browse products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pay-page">
      <div className="pay-card">
        <h3 className="pay-title">Pay with M-Pesa</h3>
        <p className="pay-subtitle">You will get a prompt on your phone</p>

        {orderItems.map(({ product, quantity }, i) => (
          <div className="pay-summary" key={i}>
            <img
              src={`${API}/static/images/${product.product_photo}`}
              alt={product.product_name}
            />
            <div>
              <p className="pay-summary-name">{product.product_name} × {quantity}</p>
              <p className="pay-summary-price">
                KES {(Number(product.product_cost) * quantity).toLocaleString()}
              </p>
            </div>
          </div>
        ))}

        {success && <div className="pay-msg success">{success}</div>}
        {error && <div className="pay-msg error">{error}</div>}

        <form onSubmit={submit}>
          <input
            type="tel"
            className="form-control mb-3 pay-input"
            placeholder="M-Pesa number (e.g. 0712345678)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <p className="pay-hint">Use the Safaricom number that will pay.</p>

          <button type="submit" className="btn pay-btn w-100" disabled={loading}>
            {loading && <span className="pay-spinner"></span>}
            {loading
              ? 'Sending prompt...'
              : `Pay KES ${total.toLocaleString()}`}
          </button>
        </form>

        <p className="pay-footer">
          <Link to="/">← Back to products</Link>
        </p>
      </div>
    </div>
  );
};

export default Mpesapayments;