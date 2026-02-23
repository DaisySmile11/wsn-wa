import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Devices from "./pages/Devices.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Admin from "./pages/Admin.jsx";
import { AuthProvider, useAuth } from "./state/auth.jsx";

function AdminRoute({children}){
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

export default function App(){
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/devices" element={<Devices/>}/>
          <Route path="/device/:id" element={<Dashboard/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/admin" element={<AdminRoute><Admin/></AdminRoute>}/>
          <Route path="*" element={<Navigate to="/" replace />}/>
        </Routes>
      </Layout>
    </AuthProvider>
  );
}
