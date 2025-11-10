// src/components/Header.jsx
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <h1>Nossa Loja Virtual</h1>
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Produtos</Link></li>
          <li><Link to="/carrinho">Carrinho</Link></li>
          <li><Link to="/checkout">Checkout</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
