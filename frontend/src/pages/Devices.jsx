import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";
import { apiGet } from "../lib/api.js";
import { fsListDeviceIds, fsGetLatest } from "../lib/firestoreRepo.js";

const badge=(s)=> s==="ALERT"?"bg-rose-100 text-rose-700":s==="WARN"?"bg-amber-100 text-amber-700":"bg-emerald-100 text-emerald-700";

export default function Devices(){
  const [demoDevices,setDemoDevices]=useState([]);
  const [firebaseIds,setFirebaseIds]=useState([]);
  const [rows,setRows]=useState([]);

  useEffect(()=>{ apiGet("/demo/devices").then(r=>setDemoDevices(r.devices||[])).catch(()=>{}); },[]);
  useEffect(()=>{ fsListDeviceIds().then(setFirebaseIds).catch(()=>setFirebaseIds([])); },[]);

  const list=useMemo(()=>{
    const demo=demoDevices.map(d=>({id:d.id,type:"Demo",locationText:d.locationText||""}));
    const fb=firebaseIds.map(id=>({id,type:"Firebase",locationText:""}));
    const m=new Map(); [...fb,...demo].forEach(x=>{ if(!m.has(x.id)) m.set(x.id,x); });
    return [...m.values()];
  },[demoDevices,firebaseIds]);

  useEffect(()=>{
    (async ()=>{
      const out=[];
      for(const d of list){
        let l=null;
        try{ l=await fsGetLatest(d.id);}catch{}
        if(!l){ try{ l=(await apiGet(`/demo/latest/${d.id}`)).latest;}catch{} }
        const sal=l?.salinity??"-", temp=l?.temperature??"-", ph=l?.ph??"-", batt=l?.batteryPct??"-";
        const ui=(sal!=="-" && sal>30)?"ALERT":(batt!=="-" && batt<20)?"WARN":"OK";
        out.push({...d,salinity:sal,temperature:temp,ph,batteryPct:batt,uiStatus:ui});
      }
      setRows(out);
    })().catch(()=>{});
  },[list]);

  return (
    <Card title="Devices">
      <div className="overflow-auto">
        <table className="min-w-[820px] w-full text-sm">
          <thead><tr className="text-left text-slate-500 border-b">
            <th className="py-2">Device</th><th className="py-2">Type</th><th className="py-2">Location</th>
            <th className="py-2">Salinity</th><th className="py-2">Temp</th><th className="py-2">pH</th><th className="py-2">Battery</th><th className="py-2">Status</th><th className="py-2"></th>
          </tr></thead>
          <tbody>
            {rows.map(r=>(
              <tr key={r.id} className="border-b last:border-0">
                <td className="py-2 font-semibold text-slate-800">{r.id}</td>
                <td className="py-2 text-slate-600">{r.type}</td>
                <td className="py-2 text-slate-600">{r.locationText||"-"}</td>
                <td className="py-2">{r.salinity} ppt</td>
                <td className="py-2">{r.temperature} °C</td>
                <td className="py-2">{r.ph}</td>
                <td className="py-2">{r.batteryPct} %</td>
                <td className="py-2"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${badge(r.uiStatus)}`}>{r.uiStatus}</span></td>
                <td className="py-2"><Link className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold" to={`/device/${r.id}`}>View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
