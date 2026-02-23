export function seededRng(seedStr){
  let x=0;
  for(let i=0;i<seedStr.length;i++) x=(x*31+seedStr.charCodeAt(i))|0;
  if(x===0) x=123456789;
  return ()=>{ x^=x<<13; x^=x>>>17; x^=x<<5; return ((x>>>0)%1000000)/1000000; };
}
