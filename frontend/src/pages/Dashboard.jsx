import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "../components/Card.jsx";
import StatCards from "../components/StatCards.jsx";
import Charts from "../components/Charts.jsx";
import { apiGet } from "../lib/api.js";
import { fsGetLatest, fsQueryBuckets } from "../lib/firestoreRepo.js";

const ranges=[
  {label:"Last 1 hour", hours:1, kind:"stats_5m"},
  {label:"Last 6 hours", hours:6, kind:"stats_5m"},
  {label:"Last 24 hours", hours:24, kind:"stats_hourly"},
  {label:"Last 7 days", hours:24*7, kind:"stats_daily"},
];

export default function Dashboard(){
  const { id } = useParams();
  const [latest,setLatest]=useState(null);
  const [readings,setReadings]=useState([]);
  const [range,setRange]=useState(ranges[1]);

  useEffect(()=>{
    (async ()=>{
      let l=null;
      try{ l=await fsGetLatest(id);}catch{}
      if(!l) l=(await apiGet(`/demo/latest/${id}`)).latest;
      setLatest(l);
    })().catch(()=>{});
  },[id]);

  useEffect(()=>{
    (async ()=>{
      const endSec=Math.floor(Date.now()/1000);
      const fromSec=endSec-range.hours*3600;
      try{
        const docs=await fsQueryBuckets(id, range.kind, fromSec, 250);
        if(docs?.length){
          setReadings(docs.map(d=>({
            measuredAtSec:d.bucketStartSec,
            salinity:d.avgSalinity ?? (d.sumSalinity/d.count),
            temperature:d.avgTemperature ?? (d.sumTemperature/d.count),
            ph:d.avgPh ?? (d.sumPh/d.count),
            batteryPct:d.avgBatteryPct ?? (d.sumBatteryPct/d.count),
          })));
          return;
        }
      }catch{}
      const h=await apiGet(`/demo/readings/${id}?hours=${range.hours}&points=160`);
      setReadings(h.readings||[]);
    })().catch(()=>{});
  },[id,range]);

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="text-2xl md:text-3xl font-extrabold text-sky-700">{id}</div>
        <div className="text-sm text-slate-600">Dashboard – salinity, temperature, pH, battery</div>
      </div>

      <StatCards latest={latest} />

      <Card title="History" right={
        <select value={range.label} onChange={(e)=>setRange(ranges.find(x=>x.label===e.target.value)||ranges[1])} className="border border-slate-200 rounded-lg px-3 py-2 bg-white text-sm">
          {ranges.map(r=><option key={r.label} value={r.label}>{r.label}</option>)}
        </select>
      }>
        <div className="text-sm text-slate-600">Ưu tiên query bucket trong Firestore; nếu không được thì fallback qua demo dataset.</div>
      </Card>

      <Charts readings={readings}/>
    </div>
  );
}
