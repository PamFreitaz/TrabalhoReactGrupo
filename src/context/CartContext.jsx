import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [carrinho, setCarrinho] = useState([]);

  useEffect(() => {
    const salvo = localStorage.getItem("carrinho");
    if (salvo) setCarrinho(JSON.parse(salvo));
  }, []);

  useEffect(() => {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }, [carrinho]);

  const adicionarProduto = (produto) => {
    const existe = carrinho.find((item) => item.id === produto.id);
    if (existe) {
      setCarrinho(carrinho.map((item) =>
        item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
      ));
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }]);
    }
  };

  const removerProduto = (id) => {
    setCarrinho(carrinho.filter((item) => item.id !== id));
  };

  const atualizarQuantidade = (id, quantidade) => {
    setCarrinho(carrinho.map((item) =>
      item.id === id ? { ...item, quantidade } : item
    ));
  };

  return (
    <CartContext.Provider value={{ carrinho, adicionarProduto, removerProduto, atualizarQuantidade }}>
      {children}
    </CartContext.Provider>
  );
}
