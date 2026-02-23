import React, { useMemo } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";

function colorForStatus(s){
  if(s==="OFFLINE") return "#94a3b8";
  if(s==="ALERT") return "#ef4444";
  if(s==="WARN") return "#f59e0b";
  return "#22c55e";
}

export default function VietnamMap({points,onPick}){
  const center=useMemo(()=>[14.6,108.2],[]);
  return (
    <div className="h-[340px] md:h-[420px]">
      <MapContainer center={center} zoom={5} scrollWheelZoom className="rounded-2xl">
        <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {points.map(p=>(
          <CircleMarker key={p.id} center={[p.lat,p.lng]} radius={8}
            pathOptions={{color:colorForStatus(p.uiStatus), fillColor:colorForStatus(p.uiStatus), fillOpacity:0.85}}
            eventHandlers={{click:()=>onPick?.(p.id)}}
          >
            <Tooltip direction="top" offset={[0,-6]} opacity={1}>
              <div className="text-xs">
                <div className="font-semibold">{p.id}</div>
                <div>{p.label||""}</div>
                <div className="text-slate-600">{p.uiStatus}</div>
              </div>
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
