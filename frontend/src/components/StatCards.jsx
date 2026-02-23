import React from "react";
function Stat({icon,label,value,unit}){
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center"><span className="text-lg">{icon}</span></div>
      <div className="flex-1">
        <div className="text-xs text-slate-500">{label}</div>
        <div className="text-xl font-semibold text-slate-800">{value ?? "-"} <span className="text-sm font-medium text-slate-500">{unit}</span></div>
      </div>
    </div>
  );
}
export default function StatCards({latest}){
  if(!latest) return null;
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <Stat icon="🧂" label="Salinity" value={latest.salinity} unit="ppt"/>
      <Stat icon="🌡️" label="Temperature" value={latest.temperature} unit="°C"/>
      <Stat icon="🧪" label="pH" value={latest.ph} unit=""/>
      <Stat icon="🔋" label="Battery" value={latest.batteryPct} unit="%"/>
    </div>
  );
}
