import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../Styling/Getproducts.css';

const API = 'https://francisomenya.alwaysdata.net';

const Getproducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart')) || [];
    } catch {
      return [];
    }
  });
  const [justAdded, setJustAdded] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API}/api/getproducts`);
        setProducts(response.data.products);
        if (response.data.message) setMessage(response.data.message);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Add a product to the cart, or increase its quantity if it is already there
  const addToCart = (product, id) => {
    const existing = cart.find((item) => item.id === id);
    const updated = existing
      ? cart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      : [...cart, { id, product, quantity: 1 }];

    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));

    // Show "Added" on this button for a moment
    setJustAdded(id);
    setTimeout(() => setJustAdded(null), 1200);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Format numbers like 1500 as "KES 1,500"
  const formatPrice = (cost) => 'KES ' + Number(cost).toLocaleString();

  // Keep each product's original position so its cart id stays the same while searching
  const query = search.trim().toLowerCase();
  const filteredProducts = products
    .map((product, originalIndex) => ({ product, originalIndex }))
    .filter(({ product }) =>
      String(product.product_name).toLowerCase().includes(query) ||
      String(product.product_description).toLowerCase().includes(query)
    );

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center products-header">
        <h3 className="products-title">Our products</h3>
        <span className="cart-count" key={cartCount}>
          🛒 {cartCount} {cartCount === 1 ? 'item' : 'items'} in cart
        </span>
      </div>

      {/* Search bar */}
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="form-control search-input"
          placeholder="Search products by name or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search products"
        />
        {search && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setSearch('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      {query && !loading && (
        <p className="search-results">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'} for "{search.trim()}"
        </p>
      )}

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-success" role="status"></div>
          <p className="mt-2 text-muted">Loading products...</p>
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-info">{message}</div>}

      {!loading && query && filteredProducts.length === 0 && (
        <div className="no-results">
          <p className="no-results-emoji">🥕</p>
          <p>No products match your search. Try a different word.</p>
        </div>
      )}

      <div className="row">
        {filteredProducts.map(({ product, originalIndex }, position) => {
          const id = product.product_id || originalIndex;
          return (
            <div className="col-12 col-sm-6 col-md-3 mb-4" key={id}>
              <div
                className="card shadow h-100 product-card"
                style={{ animationDelay: `${position * 0.08}s` }}
              >
                <div className="product-img-wrap">
                  <img
                    src={`${API}/static/images/${product.product_photo}`}
                    className="card-img-top product-img"
                    alt={product.product_name}
                  />
                </div>
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title product-name">{product.product_name}</h5>
                  <p className="card-text product-desc">{product.product_description}</p>
                  <p className="product-price mt-auto">{formatPrice(product.product_cost)}</p>
                  <div className="d-flex gap-2">
                    <button
                      className="btn product-btn flex-fill"
                      onClick={() => navigate('/mpesapayments', { state: { product } })}
                    >
                      Buy now
                    </button>
                    <button
                      className={'btn cart-btn flex-fill' + (justAdded === id ? ' added' : '')}
                      onClick={() => addToCart(product, id)}
                    >
                      {justAdded === id ? 'Added ✓' : 'Add to cart'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Getproducts;