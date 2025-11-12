import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return <div>Verificando autenticação...</div>;
    }

    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}