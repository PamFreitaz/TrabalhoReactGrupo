import axios from "axios";
import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";


function ProductCard({ produto }) {
  const [imagem, setImagem] = useState(null);
  const { adicionarProduto } = useContext(CartContext);

  useEffect(() => {
    axios
      .get(`https://pixabay.com/api/?key=53190458-475114e81b49351931cd79ca3&q=${encodeURIComponent(produto.nome)}&image_type=photo`)
      .then(res => {
        if (res.data.hits.length > 0) {
          setImagem(res.data.hits[0].webformatURL);
        } else {
          setImagem(null);
        }
      })
      .catch(err => {
        console.error("Erro ao buscar imagem:", err);
        setImagem(null);
      });
  }, [produto.nome]);

  return (
    <div className="card">
      <Link to={`/produto/${produto.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        {/* ✅ erro q não consigo resolver  */}
        {imagem ? (
          <img
            src={imagem}
            alt={produto.nome}
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover"
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "200px",
              backgroundColor: "#eee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#888",
              fontStyle: "italic"
            }}
          >
            Imagem não disponível
          </div>
        )}

        <h3>{produto.nome}</h3>
        <p>{produto.descricao}</p>
        <p><strong>R$ {produto.preco}</strong></p>
      </Link>
      <button onClick={() => adicionarProduto(produto)}>Adicionar ao carrinho</button>
    </div>
  );
}


export default ProductCard;
