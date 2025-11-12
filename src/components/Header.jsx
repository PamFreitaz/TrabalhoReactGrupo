// src/components/Header.jsx
import { Link } from 'react-router-dom';
import icone from '../assets/icone.png';


function Header() {
  return (
    <header className="header">
      <div class="icone">
      <img src={icone} alt="icone" className="icone" />
      <h1>Virtual Shop</h1>
      </div>
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Produtos</Link></li>
          <li><Link to="/carrinho">Carrinho</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
