import './App.css';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Getproducts from './Components/Getproducts';
import Signup from './Components/Signup';
import Signin from './Components/Signin';
import Addproducts from './Components/Addproducts';
import Mpesapayments from './Components/Mpesapayments';
import Notfound from './Components/Notfound';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

function App() {
  
  return (
    <Router>
    <div className="App">
      
      <Navbar/>
      <Routes>
        <Route path="/" element={<Getproducts/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/signin" element={<Signin/>} />
        <Route path="/addproducts" element={<Addproducts/>} />
        <Route path="/mpesapayments" element={<Mpesapayments/>} />
        <Route path="*" element={<Notfound/>} />

      </Routes>
      <Footer />
    </div>
    </Router>
  );
}

export default App;
