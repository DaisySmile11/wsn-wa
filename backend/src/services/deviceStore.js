import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
const DATA_PATH=path.join(__dirname,"..","data","demoDevices.json");

export const readDevices=()=>JSON.parse(fs.readFileSync(DATA_PATH,"utf-8"));
export const writeDevices=(devices)=>fs.writeFileSync(DATA_PATH, JSON.stringify(devices,null,2), "utf-8");

export function upsertDevice(device){
  const devices=readDevices();
  const idx=devices.findIndex(d=>d.id===device.id);
  if(idx>=0) devices[idx]={...devices[idx], ...device};
  else devices.push(device);
  writeDevices(devices);
  return devices;
}

export function deleteDevice(id){
  const devices=readDevices().filter(d=>d.id!==id);
  writeDevices(devices);
  return devices;
}
