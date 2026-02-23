import React from "react";
import { Link } from "react-router-dom";

function Bar({color,title,items}){
  return (
    <div className={`rounded-xl px-3 py-2 border ${color}`}>
      <div className="text-xs font-semibold mb-1">{title}</div>
      {items.length===0?(
        <div className="text-sm text-slate-600">No alerts</div>
      ):(
        <div className="text-sm text-slate-700 flex flex-wrap gap-x-3 gap-y-1">
          {items.map(d=>(
            <span key={d.id}>
              <Link className="font-bold underline" to={`/device/${d.id}`}>{d.id}</Link>
              <span className="ml-1 text-slate-600">{d.message}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AlertBars({highSal,lowBatt,offline}){
  return (
    <div className="grid md:grid-cols-3 gap-3">
      <Bar title="High Salinity Alert" color="bg-rose-50 border-rose-200" items={highSal}/>
      <Bar title="Low Battery Alert" color="bg-amber-50 border-amber-200" items={lowBatt}/>
      <Bar title="Device Offline" color="bg-slate-50 border-slate-200" items={offline}/>
    </div>
  );
}
