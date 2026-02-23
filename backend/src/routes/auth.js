import express from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";

const router=express.Router();

router.post("/login",(req,res)=>{
  const schema=z.object({ username:z.string().min(1), password:z.string().min(1) });
  const parsed=schema.safeParse(req.body);
  if(!parsed.success) return res.status(400).json({message:"Invalid body"});
  const {username,password}=parsed.data;

  const ok=username===process.env.ADMIN_USER && password===process.env.ADMIN_PASS;
  if(!ok) return res.status(401).json({message:"Wrong credentials"});

  const token=jwt.sign({role:"admin", username}, process.env.JWT_SECRET, {expiresIn:"7d"});
  res.json({token});
});

export default router;
