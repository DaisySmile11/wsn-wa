import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
const fmt=(sec)=>new Date(sec*1000).toLocaleString("vi-VN",{hour12:false,month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});

function Box({title,data,keys}){
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
      <div className="font-semibold text-slate-800 mb-2">{title}</div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="measuredAtSec" tickFormatter={fmt} minTickGap={30}/>
            <YAxis />
            <Tooltip labelFormatter={(v)=>fmt(v)} />
            <Legend />
            {keys.map(k=><Line key={k} type="monotone" dataKey={k} dot={false} />)}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function Charts({readings}){
  const data=readings||[];
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <Box title="Salinity (ppt)" data={data} keys={["salinity"]}/>
      <Box title="Temperature (°C) & pH" data={data} keys={["temperature","ph"]}/>
      <Box title="Battery (%)" data={data} keys={["batteryPct"]}/>
    </div>
  );
}
