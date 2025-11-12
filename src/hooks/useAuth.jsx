import React, { createContext, useContext, useState, useEffect } from "react";
import Api from "../services/api"; // 

const AuthContext = createContext();

export function AuthProvider({ children }) {
    
    const [User, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    
    useEffect(() => {
        const token = localStorage.getItem("token");
        const user = localStorage.getItem("user");

        if (token && user) {
            
            Api.defaults.headers.Authorization = `Bearer ${token}`;
            setUser(JSON.parse(user));
            setIsAuthenticated(true);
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
    };

    const contextValue = {
        User,
        isAuthenticated,
        isLoading,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}