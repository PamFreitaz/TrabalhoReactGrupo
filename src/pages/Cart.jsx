import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";

function Cart() {
  const { carrinho, removerProduto, atualizarQuantidade } = useContext(CartContext);

  const total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  return (
    <div>
      <h2>Carrinho</h2>
      {carrinho.length === 0 ? (
        <p>Seu carrinho está vazio.</p>
      ) : (
        carrinho.map((item) => (
          <div key={item.id}>
            <h3>{item.nome}</h3>
            <p>Preço: R$ {item.preco}</p>
            <input
              type="number"
              value={item.quantidade}
              min="1"
              onChange={(e) => atualizarQuantidade(item.id, parseInt(e.target.value))}
            />
            <button onClick={() => removerProduto(item.id)}>Remover</button>
          </div>
        ))
      )}
      <h3>Total: R$ {total.toFixed(2)}</h3>

      <Link to="/checkout">
            <button disabled={carrinho.length === 0}>Ir para o Checkout</button>
      </Link>
    </div>
  );
}

export default Cart;
