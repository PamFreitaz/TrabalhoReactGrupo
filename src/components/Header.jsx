import { Link } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth'; 

function Header() {
  
  const { isAuthenticated, logout, User } = useAuth();

  
  const userName = User?.email || 'Usuário';

  return (
    <header className="header">
      <div className="icone">
        
        <h1>Virtual Shop</h1>
      </div>
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Produtos</Link></li>
          <li><Link to="/carrinho">Carrinho</Link></li>

          
          {isAuthenticated ? (
            <>
              
              <li className="user-info">
                Olá, {userName}!
              </li>
              
              <li>
                <button
                  onClick={logout} 
                  className="btn-link logout-btn"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    fontSize: 'inherit',
                    padding: 0 
                  }}
                >
                  Sair
                </button>
              </li>
            </>
          ) : (
            
            <li>
              <Link to="/login">Login</Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;