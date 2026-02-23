import React, { createContext, useContext, useMemo, useState } from "react";
const AuthCtx=createContext(null);

export function AuthProvider({children}){
  const [token,setTokenState]=useState(()=>localStorage.getItem("wsn_token")||"");
  const value=useMemo(()=>({
    token,
    setToken:(t)=>{ setTokenState(t); if(t) localStorage.setItem("wsn_token",t); else localStorage.removeItem("wsn_token"); }
  }),[token]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
export const useAuth=()=>useContext(AuthCtx);
