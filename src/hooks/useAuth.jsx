import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import Api from "../services/api"; 


const AuthContext = createContext();

export function AuthProvider({ children }) {
    
    const [User, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const navigate = useNavigate(); 

    
    useEffect(() => {
        const token = localStorage.getItem("token");
        const userJSON = localStorage.getItem("user");

        if (token && userJSON) {
            try {
                const userData = JSON.parse(userJSON);

              
                Api.defaults.headers.Authorization = `Bearer ${token}`;

                setUser(userData);
                setIsAuthenticated(true);
            } catch (error) {
                
                console.error("Erro ao parsear dados do usuário:", error);
                logout();
            }
        }
        setIsLoading(false);
    }, []); 

    
    const login = (userData, token) => {
        
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));

        
        Api.defaults.headers.Authorization = `Bearer ${token}`;
        setUser(userData);
        setIsAuthenticated(true);

   
    };

    
    const logout = () => {
        
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        
        delete Api.defaults.headers.Authorization;

        setUser(null);
        setIsAuthenticated(false);

        
        navigate("/login");
    };

    
    const contextValue = {
        User,
        isAuthenticated,
        isLoading,
        login,
        logout,
    };

    
    if (isLoading) {
        
        return <div>Carregando autenticação...</div>;
    }

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
}


export function useAuth() {
    return useContext(AuthContext);
}