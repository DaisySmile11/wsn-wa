import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";

function L({to,children}){
  return (
    <NavLink to={to} className={({isActive})=>`px-3 py-2 rounded-lg text-sm font-medium ${isActive?'bg-white/20 text-white':'text-white/90 hover:bg-white/10'}`}>
      {children}
    </NavLink>
  );
}

export default function Navbar(){
  const { token, setToken } = useAuth();
  const nav=useNavigate();
  return (
    <header className="bg-sky-600">
      <div className="max-w-6xl mx-auto px-3 md:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"><span className="text-lg">💧</span></div>
          <div className="leading-tight">
            <div className="font-semibold">Water Quality Monitoring</div>
            <div className="text-xs text-white/80">WSN Dashboard</div>
          </div>
        </div>
        <nav className="flex items-center gap-1">
          <L to="/">Home</L>
          <L to="/devices">Devices</L>
          {token ? <L to="/admin">Admin</L> : <L to="/login">Login</L>}
          {token && (
            <button onClick={()=>{setToken(''); nav('/');}} className="ml-2 px-3 py-2 rounded-lg text-sm font-medium text-white/90 hover:bg-white/10">
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
