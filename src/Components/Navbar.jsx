import { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

const styles = `
  .soko-nav {
    background: #1f4d3a;
    animation: soko-drop 0.6s ease-out;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  }

  @keyframes soko-drop {
    from { transform: translateY(-100%); opacity: 0; }
    to   { transform: translateY(0);     opacity: 1; }
  }

  .soko-brand {
    color: #f6e7b0 !important;
    font-weight: 700;
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .soko-leaf {
    display: inline-block;
    transition: transform 0.4s ease;
  }

  .soko-brand:hover .soko-leaf {
    transform: rotate(-20deg) scale(1.2);
  }

  .soko-link {
    position: relative;
    color: #d8eadf !important;
    margin: 0 0.3rem;
    transition: color 0.25s ease;
  }

  .soko-link::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: 2px;
    width: 0;
    height: 2px;
    background: #f6e7b0;
    transition: width 0.3s ease, left 0.3s ease;
  }

  .soko-link:hover,
  .soko-link.active {
    color: #ffffff !important;
  }

  .soko-link:hover::after,
  .soko-link.active::after {
    width: 70%;
    left: 15%;
  }

  .soko-pay {
    background: #4caf50;
    color: #ffffff !important;
    border-radius: 20px;
    padding: 0.4rem 1rem !important;
    transition: background 0.25s ease, transform 0.25s ease;
  }

  .soko-pay:hover,
  .soko-pay.active {
    background: #66bb6a;
    transform: translateY(-2px);
  }

  .soko-pay::after { display: none; }

  .soko-user {
    color: #f6e7b0;
    margin: 0 0.6rem;
    animation: soko-fade 0.4s ease-out;
  }

  .soko-signout {
    background: transparent;
    color: #f6e7b0;
    border: 1.5px solid #f6e7b0;
    border-radius: 20px;
    padding: 0.35rem 1rem;
    margin-left: 0.3rem;
    transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
    animation: soko-fade 0.4s ease-out;
  }

  .soko-signout:hover {
    background: #f6e7b0;
    color: #1f4d3a;
    transform: translateY(-2px);
  }

  @keyframes soko-fade {
    from { opacity: 0; transform: translateY(-6px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .soko-badge {
    display: inline-block;
    background: #f6e7b0;
    color: #1f4d3a;
    font-size: 0.72rem;
    font-weight: 700;
    border-radius: 20px;
    padding: 0.05rem 0.5rem;
    margin-left: 0.3rem;
    animation: soko-pop 0.35s ease-out;
  }

  @keyframes soko-pop {
    0% { transform: scale(0.5); }
    70% { transform: scale(1.3); }
    100% { transform: scale(1); }
  }

  .soko-toggler {
    border-color: #f6e7b0 !important;
  }

  .soko-toggler .navbar-toggler-icon {
    filter: invert(1);
  }

  .soko-collapse {
    transition: max-height 0.35s ease;
  }

  @media (max-width: 991px) {
    .soko-collapse {
      max-height: 0;
      overflow: hidden;
      display: block !important;
    }
    .soko-collapse.open {
      max-height: 400px;
    }
    .soko-link {
      padding: 0.6rem 0 !important;
    }
    .soko-link::after {
      left: 0;
    }
    .soko-link:hover::after,
    .soko-link.active::after {
      width: 40px;
      left: 0;
    }
    .soko-pay {
      display: inline-block;
      margin: 0.5rem 0;
    }
    .soko-user {
      display: block;
      margin: 0.6rem 0 0.3rem;
    }
    .soko-signout {
      margin: 0.3rem 0 0.8rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .soko-nav, .soko-leaf, .soko-link, .soko-link::after,
    .soko-pay, .soko-collapse, .soko-user, .soko-signout, .soko-badge {
      animation: none;
      transition: none;
    }
  }
`;

function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const close = () => setOpen(false);

  // Re-check who is signed in every time the page changes,
  // so the navbar updates right after signing in
  useEffect(() => {
    try {
      setUser(JSON.parse(localStorage.getItem('user')));
    } catch {
      setUser(null);
    }
  }, [location]);

  const signout = () => {
    localStorage.removeItem('user');
    setUser(null);
    close();
    navigate('/signin');
  };

  const linkClass = ({ isActive }) =>
    'nav-link soko-link' + (isActive ? ' active' : '');

  return (
    <>
      <style>{styles}</style>
      <nav className="navbar navbar-expand-lg soko-nav sticky-top">
        <div className="container">
          <Link className="navbar-brand soko-brand" to="/" onClick={close}>
            <span className="soko-leaf">🌿</span> SokoGarden
          </Link>

          <button
            className="navbar-toggler soko-toggler"
            type="button"
            aria-controls="sokoNav"
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            id="sokoNav"
            className={'collapse navbar-collapse soko-collapse' + (open ? ' open' : '')}
          >
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item">
                <NavLink end to="/" className={linkClass} onClick={close}>
                  Products
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/addproducts" className={linkClass} onClick={close}>
                  Add product
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/cart" className={linkClass} onClick={close}>
                  🛒 Cart
                  {cartCount > 0 && (
                    <span className="soko-badge" key={cartCount}>{cartCount}</span>
                  )}
                </NavLink>
              </li>
              {!user && (
                <>
                  <li className="nav-item">
                    <NavLink to="/signin" className={linkClass} onClick={close}>
                      Sign in
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink to="/signup" className={linkClass} onClick={close}>
                      Sign up
                    </NavLink>
                  </li>
                </>
              )}
              
              {user && (
                <>
                  <li className="nav-item">
                    <span className="soko-user">Hi, {user.username}</span>
                  </li>
                  <li className="nav-item">
                    <button type="button" className="soko-signout" onClick={signout}>
                      Sign out
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;