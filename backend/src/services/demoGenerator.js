import { seededRng } from "../lib/rng.js";
import { clamp } from "../lib/time.js";

const wave = (t, periodSec, phase=0)=>Math.sin((2*Math.PI*(t+phase))/periodSec);

export function generateSeries({ deviceId, endSec, points, hours }){
  const rng=seededRng(deviceId);
  const startSec=endSec-hours*3600;
  const step=Math.max(60, Math.floor((hours*3600)/points));

  const baseSal=5+rng()*20;
  const baseTemp=24+rng()*6;
  const basePh=7.7+rng()*0.6;
  const startBattery=60+rng()*40;

  const out=[];
  let i=0;
  for(let t=startSec;t<=endSec;t+=step){
    const tide=wave(t, 12*3600, 1000*rng());
    const daily=wave(t, 24*3600, 2000*rng());

    const salinity=clamp(baseSal+6*tide+1.2*(rng()-0.5), 0, 45);
    const temperature=clamp(baseTemp+1.5*daily+0.6*(rng()-0.5), 10, 40);
    const ph=clamp(basePh+0.12*daily+0.06*(rng()-0.5), 6.5, 9.0);

    const battery=clamp(startBattery-0.35*(i*step/3600)+0.6*(rng()-0.5), 0, 100);
    const batteryVolt=clamp(3.1+(battery/100)*1.1+0.03*(rng()-0.5), 3.0, 4.25);

    const alerts=[];
    if(salinity>30) alerts.push("HIGH_SALINITY");
    if(battery<20) alerts.push("LOW_BATTERY");
    const status=alerts.length===0?"OK":(alerts.includes("HIGH_SALINITY")?"ALERT":"WARN");

    out.push({
      measuredAtSec: Math.floor(t),
      salinity: Number(salinity.toFixed(1)),
      temperature: Number(temperature.toFixed(1)),
      ph: Number(ph.toFixed(2)),
      batteryPct: Number(battery.toFixed(0)),
      batteryVolt: Number(batteryVolt.toFixed(2)),
      alerts,
      status
    });
    i++;
  }
  return out;
}

export const latestFromSeries=(series)=>({ ...series[series.length-1], updatedAtSec: series[series.length-1].measuredAtSec });
