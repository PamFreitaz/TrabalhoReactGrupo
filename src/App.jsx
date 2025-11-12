// src/App.jsx
import React from "react";
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ProductsList from './pages/ProductsList.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import ProtectedRoute from "./routes/ProtectedRoute";
import NotFound from "./pages/NotFound";
import VLibras from '@djpfs/react-vlibras';
//import Checkout from './pages/Checkout.jsx';
import Login from './pages/Login.jsx';

function App() {
  return (
     <div className="app">
        <Header />

        <main>
          <VLibras forceOnload={true} />
          <Routes>
            <Route path="/" element={<ProductsList />} />
            <Route path="/produto/:id" element={<ProductDetails />} />
            <Route path="/carrinho" element={<Cart />} />
            {/*<Route path="/checkout" element={<Checkout />} />*/}
            <Route path="/login" element={<Login />} />
              <Route path="*" element={<NotFound />} />
            
          </Routes>
        </main>

        <Footer />
      </div>
    
    
  );
}

export default App;


   