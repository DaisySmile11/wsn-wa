import { collection, doc, getDoc, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { db } from "./firebase";

export async function fsListDeviceIds(){
  const snap=await getDocs(collection(db,"devices"));
  return snap.docs.map(d=>d.id);
}

export async function fsGetLatest(deviceId){
  const ref=doc(db, `devices/${deviceId}/stats/latest`);
  const snap=await getDoc(ref);
  if(!snap.exists()) return null;
  return { deviceId, ...snap.data() };
}

export async function fsQueryBuckets(deviceId, kind, fromSec, maxPoints=200){
  const col=collection(db, `devices/${deviceId}/${kind}`);
  const q=query(col, where("bucketStartSec", ">=", fromSec), orderBy("bucketStartSec","asc"), limit(maxPoints));
  const snap=await getDocs(q);
  return snap.docs.map(d=>d.data());
}
