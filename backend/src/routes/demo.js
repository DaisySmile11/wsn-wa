import express from "express";
import { z } from "zod";
import { nowSec } from "../lib/time.js";
import { readDevices } from "../services/deviceStore.js";
import { generateSeries, latestFromSeries } from "../services/demoGenerator.js";

const router=express.Router();

router.get("/devices",(req,res)=>res.json({devices: readDevices()}));

router.get("/latest/:deviceId",(req,res)=>{
  const deviceId=req.params.deviceId;
  const series=generateSeries({deviceId, endSec: nowSec(), points:60, hours:6});
  res.json({latest: latestFromSeries(series)});
});

router.get("/readings/:deviceId",(req,res)=>{
  const schema=z.object({
    hours: z.coerce.number().min(1).max(24*30).default(6),
    points: z.coerce.number().min(20).max(1000).default(160),
  });
  const parsed=schema.safeParse(req.query);
  if(!parsed.success) return res.status(400).json({message:"Invalid query"});
  const {hours,points}=parsed.data;
  const deviceId=req.params.deviceId;
  const series=generateSeries({deviceId, endSec: nowSec(), points, hours});
  res.json({readings: series});
});

export default router;
