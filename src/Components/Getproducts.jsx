import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useCart, getProductId } from '../Context/CartContext';
import '../Styling/Getproducts.css';

const API = 'https://francisomenya.alwaysdata.net';

const Getproducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [justAdded, setJustAdded] = useState(null);
  const [toast, setToast] = useState('');
  const timers = useRef([]);

  const { items, addToCart } = useCart();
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
    const pending = timers.current;
    return () => pending.forEach(clearTimeout); // clean up timers when leaving the page
  }, []);

  const handleAdd = (product) => {
    addToCart(product);
    const id = getProductId(product);
    setJustAdded(id);
    setToast(`${product.product_name} added to cart`);
    timers.current.push(setTimeout(() => setJustAdded(null), 1200));
    timers.current.push(setTimeout(() => setToast(''), 2800));
  };

  const formatPrice = (cost) => 'KES ' + Number(cost).toLocaleString();

  // Search by name or description, then sort
  const query = search.trim().toLowerCase();
  const visible = products
    .filter(
      (p) =>
        String(p.product_name).toLowerCase().includes(query) ||
        String(p.product_description).toLowerCase().includes(query)
    )
    .sort((a, b) => {
      if (sort === 'price-asc') return Number(a.product_cost) - Number(b.product_cost);
      if (sort === 'price-desc') return Number(b.product_cost) - Number(a.product_cost);
      if (sort === 'name') return String(a.product_name).localeCompare(String(b.product_name));
      return 0;
    });

  return (
    <>
      {/* Hero with the centered search bar */}
      <section className="hero">
        <span className="hero-float f1">🥕</span>
        <span className="hero-float f2">🍅</span>
        <span className="hero-float f3">🥬</span>
        <span className="hero-float f4">🍋</span>

        <div className="hero-inner">
          <span className="hero-tag">🌱 Fresh · Local · Affordable</span>
          <h1 className="hero-title">Fresh from the garden to your door</h1>
          <p className="hero-sub">
            Browse quality produce and garden goods from local sellers, and pay
            easily with M-Pesa.
          </p>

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
        </div>
      </section>

      <div className="container">
        {/* Feature strip */}
        <div className="row features">
          <div className="col-12 col-md-4"><div className="feature"><span>🚚</span><div><b>Fast delivery</b><small>Straight to your door</small></div></div></div>
          <div className="col-12 col-md-4"><div className="feature"><span>📲</span><div><b>Pay with M-Pesa</b><small>Quick and secure</small></div></div></div>
          <div className="col-12 col-md-4"><div className="feature"><span>🌿</span><div><b>Fresh quality</b><small>From trusted sellers</small></div></div></div>
        </div>

        {/* Toolbar */}
        {!loading && !error && products.length > 0 && (
          <div className="toolbar">
            <p className="toolbar-count">
              {query
                ? `${visible.length} ${visible.length === 1 ? 'result' : 'results'} for "${search.trim()}"`
                : `${visible.length} ${visible.length === 1 ? 'product' : 'products'}`}
            </p>
            <select
              className="form-select sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-info">{message}</div>}

        {/* Loading skeletons */}
        {loading && (
          <div className="row">
            {[0, 1, 2, 3].map((n) => (
              <div className="col-12 col-sm-6 col-md-3 mb-4" key={n}>
                <div className="card skeleton-card">
                  <div className="skeleton skeleton-img"></div>
                  <div className="card-body">
                    <div className="skeleton skeleton-line w-75"></div>
                    <div className="skeleton skeleton-line"></div>
                    <div className="skeleton skeleton-line w-50"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && query && visible.length === 0 && (
          <div className="no-results">
            <p className="no-results-emoji">🥕</p>
            <p>No products match your search. Try a different word.</p>
          </div>
        )}

        <div className="row">
          {visible.map((product, position) => {
            const id = getProductId(product);
            const inCart = items.find((item) => item.id === id);
            return (
              <div className="col-12 col-sm-6 col-md-3 mb-4" key={id}>
                <div
                  className="card shadow h-100 product-card"
                  style={{ animationDelay: `${position * 0.08}s` }}
                >
                  <div className="product-img-wrap">
                    {inCart && <span className="in-cart-badge">In cart × {inCart.quantity}</span>}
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
                        onClick={() => handleAdd(product)}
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

      {/* Toast */}
      {toast && (
        <div className="cart-toast" role="status">
          <span>✅ {toast}</span>
          <Link to="/cart">View cart</Link>
        </div>
      )}
    </>
  );
};

export default Getproducts;
