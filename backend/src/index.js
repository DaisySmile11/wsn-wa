import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import demoRoutes from "./routes/demo.js";
import adminRoutes from "./routes/admin.js";

dotenv.config();

const app=express();
app.use(express.json({limit:"1mb"}));
app.use(morgan("dev"));

const FRONTEND_ORIGIN=process.env.FRONTEND_ORIGIN;
app.use(cors({ origin: FRONTEND_ORIGIN ? [FRONTEND_ORIGIN] : true }));

app.get("/api/health",(req,res)=>res.json({ok:true}));
app.use("/api/auth", authRoutes);
app.use("/api/demo", demoRoutes);
app.use("/api/admin", adminRoutes);

// serve frontend build
const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
const publicDir=path.join(__dirname,"..","public");

app.use(express.static(publicDir));
app.get("*",(req,res)=>res.sendFile(path.join(publicDir,"index.html")));

const port=process.env.PORT||8080;
app.listen(port, ()=>console.log(`Backend listening on http://localhost:${port}`));
