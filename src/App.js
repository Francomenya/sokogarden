import './App.css';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Getproducts from './Components/Getproducts';
import Signup from './Components/Signup';
import Signin from './Components/Signin';
import Addproducts from './Components/Addproducts';
import Mpesapayments from './Components/Mpesapayments';
import Cart from './Components/Cart';
import Notfound from './Components/Notfound';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import { CartProvider } from './Context/CartContext';

// Jump to the top whenever the page changes
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Floating button that appears after scrolling down
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      className={'back-to-top' + (show ? ' visible' : '')}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      ↑
    </button>
  );
}

// Routes inside a wrapper that fades in on every page change
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <main className="page-transition" key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Getproducts />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/addproducts" element={<Addproducts />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/mpesapayments" element={<Mpesapayments />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </main>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="App">
          <Navbar />
          <AnimatedRoutes />
          <Footer />
          <BackToTop />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
