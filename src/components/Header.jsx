// src/components/Header.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Header() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="inner container">
        <h2 style={{ margin: 0 }}>
          <Link to="/" className="brand-link">Nossa Loja Virtual</Link>
        </h2>
        <nav className="nav">
          <Link to="/dashboard" className="btn secondary">Produtos</Link>
          <Link to="/products/new" className="btn secondary">Novo</Link>
          <Link to="/cart" className="btn secondary">Carrinho</Link>
          <Link to="/checkout" className="btn secondary">Checkout</Link>

          {isAuthenticated ? (
            <>
              <span className="greeting">Olá, {user?.name || user?.email}</span>
              <button className="btn" onClick={handleLogout}>Sair</button>
            </>
          ) : (
            <Link to="/login" className="btn">Entrar</Link>
          )}
        </nav>
      </div>
    </header>
  );
}


