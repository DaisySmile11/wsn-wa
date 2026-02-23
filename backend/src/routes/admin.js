import express from "express";
import { z } from "zod";
import { requireAdmin } from "../middleware/auth.js";
import { readDevices, upsertDevice, deleteDevice } from "../services/deviceStore.js";

const router=express.Router();

router.get("/devices", requireAdmin, (req,res)=>res.json({devices: readDevices()}));

router.post("/devices", requireAdmin, (req,res)=>{
  const schema=z.object({
    id:z.string().min(2),
    name:z.string().min(2).optional(),
    label:z.string().min(2),
    lat:z.coerce.number(),
    lng:z.coerce.number(),
    locationText:z.string().optional()
  });
  const parsed=schema.safeParse(req.body);
  if(!parsed.success) return res.status(400).json({message:"Invalid body", issues: parsed.error.issues});
  const devices=upsertDevice({...parsed.data, name: parsed.data.name ?? parsed.data.id});
  res.json({devices});
});

router.delete("/devices/:id", requireAdmin, (req,res)=>res.json({devices: deleteDevice(req.params.id)}));

export default router;
