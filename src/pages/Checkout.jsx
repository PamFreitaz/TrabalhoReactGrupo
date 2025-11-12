import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [carrinho, setCarrinho] = useState([]);
  const [total, setTotal] = useState(0);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [endereco, setEndereco] = useState("");
  const navigate = useNavigate();

  // Carrega o carrinho salvo no localStorage
  useEffect(() => {
    const itensSalvos = JSON.parse(localStorage.getItem("carrinho")) || [];
    setCarrinho(itensSalvos);

    const totalCalculado = itensSalvos.reduce(
      (acc, item) => acc + (item.preco || 0) * (item.quantidade || 1),
      0
    );
    setTotal(totalCalculado);
  }, []);

  const finalizarCompra = () => {
    if (!nome || !email || !endereco) {
      alert("Por favor, preencha todos os campos antes de finalizar a compra.");
      return;
    }

    const pedido = {
      cliente: { nome, email, endereco },
      itens: carrinho,
      total,
      data: new Date().toLocaleString(),
    };

    console.log("Pedido finalizado:", pedido);

    // Limpa carrinho
    localStorage.removeItem("carrinho");
    setCarrinho([]);
    setTotal(0);

    alert("Compra finalizada com sucesso!");
    navigate("/");
  };

  return (
    <main className="checkout" style={{ padding: "40px", textAlign: "center" }}>
      <h1>Checkout</h1>

      {carrinho.length === 0 ? (
        <p>Seu carrinho está vazio.</p>
      ) : (
        <>
          <h2>Produtos no carrinho</h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              margin: "20px auto",
              width: "60%",
              border: "1px solid #ccc",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            {carrinho.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "5px 10px",
                  borderBottom: "1px solid #ddd",
                }}
              >
                <span>{item.nome}</span>
                <span>
                  {item.quantidade} x R$ {item.preco?.toFixed(2) || "0.00"}
                </span>
              </div>
            ))}
            <h3 style={{ marginTop: "10px" }}>Total: R$ {total.toFixed(2)}</h3>
          </div>

          <h2>Dados do comprador</h2>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              width: "60%",
              margin: "20px auto",
            }}
          >
            <input
              type="text"
              placeholder="Nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Endereço completo"
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={finalizarCompra}
              style={{
                marginTop: "20px",
                backgroundColor: "#339b2aff",
                color: "white",
                border: "none",
                padding: "10px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Finalizar Compra
            </button>
          </form>
        </>
      )}
    </main>
  );
}