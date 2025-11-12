// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ProductsList from './pages/ProductsList.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Login from './pages/Login.jsx';

import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Routes>

          
          <Route path="/login" element={<Login />} />
           <Route element={<ProtectedRoute />}>

            
            <Route path="/" element={<ProductsList />} />

            
            <Route path="/produto/:id" element={<ProductDetails />} />

            
            <Route path="/carrinho" element={<Cart />} />

            
            <Route path="/checkout" element={<Checkout />} />

          </Route>

          
          <Route path="*" element={<div>Página Não Encontrada (404)</div>} />

        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;