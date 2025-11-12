import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";

function Cart() {
  const { carrinho, removerProduto, atualizarQuantidade } = useContext(CartContext);
  const total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Carrinho</h2>

      {carrinho.length === 0 ? (
        <p className="cart-empty">Seu carrinho está vazio.</p>
      ) : (
        <div className="cart-list">
          {carrinho.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.imagem} alt={item.nome} className="cart-item-img" />
              <div className="cart-item-info">
                <h3>{item.nome}</h3>
                <p>Preço: <strong>R$ {item.preco.toFixed(2)}</strong></p>
                <div className="cart-quantity">
                  <label>Qtd:</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantidade}
                    onChange={(e) => atualizarQuantidade(item.id, parseInt(e.target.value))}
                  />
                </div>
                <button
                  className="cart-remove-btn"
                  onClick={() => removerProduto(item.id)}
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-footer">
        <h3>Total: <span>R$ {total.toFixed(2)}</span></h3>
        <Link to="/checkout">
          <button className="cart-checkout-btn" disabled={carrinho.length === 0}>
            Ir para o Checkout
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Cart;