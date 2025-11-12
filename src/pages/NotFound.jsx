import React from "react";
import { useNavigate } from "react-router-dom";
import "./notfound.css";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="notfound-container">
            <div className="notfound-content">
                <h1 className="notfound-title">404</h1>
                <h2 className="notfound-subtitle">Página não encontrada</h2>
                <p className="notfound-text">
                    O link que você acessou pode estar incorreto ou a página foi removida.
                </p>
                <button className="btn" onClick={() => navigate("/productlist")}>
                    Voltar ao início
                </button>
            </div>
        </div>
    );
}