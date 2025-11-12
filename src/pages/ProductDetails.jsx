import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);

  useEffect(() => {
    api.get(`/api/produtos/${id}`)
      .then(res => setProduto(res.data))
      .catch(err => console.error("Erro ao buscar produto:", err));
  }, [id]);

  if (!produto) return <p>Carregando...</p>;

  return (
    <div className="produto-detalhes">
      <h2>{produto.nome}</h2>
      <img
        src={`https://pixabay.com/api/?key=53190458-475114e81b49351931cd79ca3&q=${produto.nome}&image_type=photo`}
        alt={produto.nome}
      />
      <p>{produto.descricao}</p>
      <p><strong>Preço:</strong> R$ {produto.preco}</p>
      <p><strong>Categoria:</strong> {produto.categoriaNome}</p>
      <button>Adicionar ao carrinho</button>
    </div>
  );
}

export default ProductDetails;
