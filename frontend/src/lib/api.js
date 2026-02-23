const API_BASE=import.meta.env.VITE_API_BASE||'/api';
export async function apiGet(p){const r=await fetch(`${API_BASE}${p}`); if(!r.ok) throw new Error('GET failed'); return r.json();}
export async function apiPost(p,b,token){const r=await fetch(`${API_BASE}${p}`,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},body:JSON.stringify(b)}); if(!r.ok) throw new Error(await r.text()); return r.json();}
export async function apiDelete(p,token){const r=await fetch(`${API_BASE}${p}`,{method:'DELETE',headers: token?{Authorization:`Bearer ${token}`}:{}}); if(!r.ok) throw new Error('DELETE failed'); return r.json();}
