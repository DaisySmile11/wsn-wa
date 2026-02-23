import React, { useEffect, useState } from "react";
import Card from "../components/Card.jsx";
import { apiDelete, apiGet, apiPost } from "../lib/api.js";
import { useAuth } from "../state/auth.jsx";

export default function Admin(){
  const { token } = useAuth();
  const [devices,setDevices]=useState([]);
  const [form,setForm]=useState({id:"",label:"",lat:10.8,lng:106.7,locationText:""});
  const [err,setErr]=useState("");

  useEffect(()=>{ apiGet("/demo/devices").then(r=>setDevices(r.devices||[])).catch(()=>{}); },[]);

  async function save(e){
    e.preventDefault(); setErr("");
    try{
      const r=await apiPost("/admin/devices",form,token);
      setDevices(r.devices||[]);
      setForm({id:"",label:"",lat:10.8,lng:106.7,locationText:""});
    }catch{ setErr("Không thêm được device (token/body)"); }
  }

  async function del(id){
    setErr("");
    try{
      const r=await apiDelete(`/admin/devices/${id}`,token);
      setDevices(r.devices||[]);
    }catch{ setErr("Không xoá được device"); }
  }

  return (
    <div className="space-y-4">
      <Card title="Manage Devices (Admin)">
        <div className="text-sm text-slate-600">Admin có thể thêm/xoá device demo.</div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card title="Add / Update Device">
          <form onSubmit={save} className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <div className="text-sm text-slate-600 mb-1">Device ID</div>
              <input className="w-full border rounded-lg px-3 py-2" value={form.id} onChange={(e)=>setForm(f=>({...f,id:e.target.value}))}/>
            </div>
            <div className="col-span-2">
              <div className="text-sm text-slate-600 mb-1">Label</div>
              <input className="w-full border rounded-lg px-3 py-2" value={form.label} onChange={(e)=>setForm(f=>({...f,label:e.target.value}))}/>
            </div>
            <div>
              <div className="text-sm text-slate-600 mb-1">Lat</div>
              <input className="w-full border rounded-lg px-3 py-2" value={form.lat} onChange={(e)=>setForm(f=>({...f,lat:e.target.value}))}/>
            </div>
            <div>
              <div className="text-sm text-slate-600 mb-1">Lng</div>
              <input className="w-full border rounded-lg px-3 py-2" value={form.lng} onChange={(e)=>setForm(f=>({...f,lng:e.target.value}))}/>
            </div>
            <div className="col-span-2">
              <div className="text-sm text-slate-600 mb-1">Location Text</div>
              <input className="w-full border rounded-lg px-3 py-2" value={form.locationText} onChange={(e)=>setForm(f=>({...f,locationText:e.target.value}))}/>
            </div>
            {err && <div className="col-span-2 text-sm text-rose-600">{err}</div>}
            <button className="col-span-2 py-2.5 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-700">Save</button>
          </form>
        </Card>

        <Card title="Device List">
          <div className="space-y-2">
            {devices.map(d=>(
              <div key={d.id} className="flex items-center justify-between border rounded-xl px-3 py-2">
                <div>
                  <div className="font-semibold text-slate-800">{d.id}</div>
                  <div className="text-xs text-slate-500">{d.label} • {d.lat}, {d.lng}</div>
                </div>
                <button onClick={()=>del(d.id)} className="px-3 py-2 rounded-lg bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700">Delete</button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
