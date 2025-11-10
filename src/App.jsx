// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ProductsList from './pages/ProductsList.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
// Importações futuras:
// import Cart from './pages/Cart.jsx';
// import Checkout from './pages/Checkout.jsx';
// import Login from './pages/Login.jsx';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<ProductsList />} />
            <Route path="/produto/:id" element={<ProductDetails />} />
            <Route path="/carrinho" element={<Cart />} />
            {/* Rotas futuras:
            <Route path="/carrinho" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            */}
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
