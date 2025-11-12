import { useState } from "react";
import Api from "../services/api";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
    
    const [Email, setEmail] = useState("");
    const [Senha, setSenha] = useState("");
    const [Loading, setLoading] = useState(false);

    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);

            
            const res = await Api.post("/api/auth/login", {
                username: Email,
                password: Senha,
            });

            const token = res.data.token;

            if (token) {
                
                const userData = { email: Email };

                console.log("Login bem-sucedido. Token:", token);

                
                login(userData, token);

                navigate("/productcard"); 
            } else {
                
                alert("Token não encontrado na resposta do servidor.");
            }
        } catch (err) {
            
            let errorMessage = "Erro desconhecido ao autenticar.";

            if (err.response) {
                
                errorMessage = err.response.data.error || err.response.data.message || `Status ${err.response.status}. Usuário ou senha incorretos.`;
            } else if (err.message) {
                
                errorMessage = `Erro de conexão: ${err.message}`;
            }

            alert("Falha ao autenticar: " + errorMessage);
            console.error("Erro de Login:", err);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="form-card">
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <label>Email</label>
                    <input
                        className="input"
                        type="email" 
                        value={Email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <label>Senha</label>
                    <input
                        className="input"
                        type="password"
                        value={Senha}
                        onChange={(e) => setSenha(e.target.value)}
                        required
                    />
                    <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                        <button className="btn" type="submit" disabled={Loading}>
                            {Loading ? "Carregando..." : "Entrar"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}