import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card.jsx";
import AlertBars from "../components/AlertBars.jsx";
import VietnamMap from "../components/VietnamMap.jsx";
import StatCards from "../components/StatCards.jsx";
import Charts from "../components/Charts.jsx";
import { apiGet } from "../lib/api.js";
import { fsListDeviceIds, fsGetLatest } from "../lib/firestoreRepo.js";

export default function Home(){
  const nav=useNavigate();
  const [demoDevices,setDemoDevices]=useState([]);
  const [firebaseIds,setFirebaseIds]=useState([]);
  const [latestById,setLatestById]=useState({});
  const [selectedId,setSelectedId]=useState("");
  const [readings,setReadings]=useState([]);

  useEffect(()=>{ apiGet("/demo/devices").then(r=>setDemoDevices(r.devices||[])).catch(()=>{}); },[]);
  useEffect(()=>{ fsListDeviceIds().then(setFirebaseIds).catch(()=>setFirebaseIds([])); },[]);

  const options=useMemo(()=>{
    const demo=demoDevices.map(d=>({id:d.id, label:d.label, source:"demo"}));
    const fb=firebaseIds.map(id=>({id, label:id, source:"firebase"}));
    const m=new Map(); [...fb,...demo].forEach(x=>{ if(!m.has(x.id)) m.set(x.id,x); });
    return [...m.values()];
  },[demoDevices,firebaseIds]);

  useEffect(()=>{ if(!selectedId && options.length) setSelectedId(options[0].id); },[options,selectedId]);

  useEffect(()=>{
    if(!selectedId) return;
    (async ()=>{
      let latest=null;
      try{ latest=await fsGetLatest(selectedId); }catch{}
      if(!latest) latest=(await apiGet(`/demo/latest/${selectedId}`)).latest;
      setLatestById(p=>({...p,[selectedId]:latest}));
      const h=await apiGet(`/demo/readings/${selectedId}?hours=6&points=120`);
      setReadings(h.readings||[]);
    })().catch(()=>{});
  },[selectedId]);

  const points=useMemo(()=>{
    const rnd=(s)=>{ let x=0; for(let i=0;i<s.length;i++) x=(x*31+s.charCodeAt(i))|0; return ((x>>>0)%1000)/1000; };
    const base=demoDevices.map(d=>({id:d.id,label:d.label,lat:d.lat,lng:d.lng,uiStatus:"OK"}));
    const fb=firebaseIds.map(id=>({id,label:id,lat:10+rnd(id)*12,lng:102+rnd(id+'x')*8,uiStatus:"OK"}));
    const map=new Map(); [...fb,...base].forEach(p=>map.set(p.id,p));
    for(const [id,p] of map){
      const latest=latestById[id];
      if(!latest) continue;
      const salHigh=(latest.salinity??0)>30 || (latest.alerts||[]).includes("HIGH_SALINITY");
      const battLow=(latest.batteryPct??100)<20 || (latest.alerts||[]).includes("LOW_BATTERY");
      let ui="OK"; if(salHigh) ui="ALERT"; else if(battLow) ui="WARN";
      map.set(id,{...p,uiStatus:ui});
    }
    return [...map.values()];
  },[demoDevices,firebaseIds,latestById]);

  const alerts=useMemo(()=>{
    const highSal=[], lowBatt=[], offline=[];
    for(const p of points){
      if(p.uiStatus==="ALERT") highSal.push({id:p.id,message:"Salinity vượt ngưỡng"});
      if(p.uiStatus==="WARN") lowBatt.push({id:p.id,message:"Pin yếu"});
      if(p.uiStatus==="OFFLINE") offline.push({id:p.id,message:"Không phản hồi"});
    }
    return {highSal,lowBatt,offline};
  },[points]);

  const selectedLatest=latestById[selectedId];

  return (
    <div className="space-y-4">
      <Card title="Welcome to the Water Quality Monitoring Dashboard">
        <div className="text-slate-600 text-sm">
          WebApp hiển thị dữ liệu WSN (salinity, temperature, pH, battery) đọc từ Firestore + dataset demo để biểu đồ luôn đầy đủ.
        </div>
      </Card>

      <AlertBars highSal={alerts.highSal} lowBatt={alerts.lowBatt} offline={alerts.offline} />

      <Card title="Select Device" right={
        <button onClick={()=>selectedId&&nav(`/device/${selectedId}`)} className="px-3 py-2 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700">
          Go to Dashboard
        </button>
      }>
        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
          <div className="text-sm text-slate-600">Select Device:</div>
          <select value={selectedId} onChange={(e)=>setSelectedId(e.target.value)} className="border border-slate-200 rounded-lg px-3 py-2 bg-white text-sm min-w-[220px]">
            {options.map(o=><option key={o.id} value={o.id}>{o.id}</option>)}
          </select>
        </div>
      </Card>

      <div className="text-center">
        <div className="text-2xl md:text-3xl font-extrabold text-sky-700">Device Dashboard – <span className="text-sky-900">{selectedId||"-"}</span></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Card title="Vietnam Map (Device Locations)">
            <VietnamMap points={points} onPick={(id)=>nav(`/device/${id}`)} />
            <div className="text-xs text-slate-500 mt-2">Đỏ: salinity cao • Vàng: pin yếu • Xanh: bình thường • Xám: offline</div>
          </Card>
        </div>
        <div className="space-y-3">
          <StatCards latest={selectedLatest}/>
          <Card title="Notes">
            <div className="text-sm text-slate-600">2 thiết bị thật trong Firebase nếu chưa set location thì mình gán ngẫu nhiên để map vẫn hiển thị.</div>
          </Card>
        </div>
      </div>

      <Charts readings={readings}/>
    </div>
  );
}
