import React, { useState } from "react";
import Card from "../components/Card.jsx";
import { apiPost } from "../lib/api.js";
import { useAuth } from "../state/auth.jsx";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const { setToken } = useAuth();
  const nav=useNavigate();
  const [username,setUsername]=useState("admin");
  const [password,setPassword]=useState("admin123");
  const [err,setErr]=useState("");

  async function submit(e){
    e.preventDefault(); setErr("");
    try{
      const r=await apiPost("/auth/login",{username,password});
      setToken(r.token);
      nav("/admin");
    }catch{ setErr("Login failed"); }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card title="Admin Login">
        <form onSubmit={submit} className="space-y-3">
          <div>
            <div className="text-sm text-slate-600 mb-1">Username</div>
            <input className="w-full border border-slate-200 rounded-lg px-3 py-2" value={username} onChange={(e)=>setUsername(e.target.value)}/>
          </div>
          <div>
            <div className="text-sm text-slate-600 mb-1">Password</div>
            <input type="password" className="w-full border border-slate-200 rounded-lg px-3 py-2" value={password} onChange={(e)=>setPassword(e.target.value)}/>
          </div>
          {err && <div className="text-sm text-rose-600">{err}</div>}
          <button className="w-full py-2.5 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-700">Login</button>
          <div className="text-xs text-slate-500">Mặc định: admin / admin123 (đổi ở backend/.env)</div>
        </form>
      </Card>
    </div>
  );
}
