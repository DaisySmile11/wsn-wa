import jwt from "jsonwebtoken";
export function requireAdmin(req,res,next){
  const h=req.headers.authorization||"";
  const token=h.startsWith("Bearer ")?h.slice(7):null;
  if(!token) return res.status(401).json({message:"Missing token"});
  try{
    const payload=jwt.verify(token, process.env.JWT_SECRET);
    req.user=payload;
    if(payload?.role!=="admin") return res.status(403).json({message:"Forbidden"});
    next();
  }catch{
    return res.status(401).json({message:"Invalid token"});
  }
}
