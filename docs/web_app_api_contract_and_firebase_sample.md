# 📘 API Contract – ESP32 IoT Salinity / Temp / pH System

## 1. Overview
Hệ thống gồm:
- **ESP32 / Realtime source** gửi dữ liệu
- **Firebase Cloud Functions** xử lý
- **Firestore** là database chính cho WebApp

WebApp **KHÔNG đọc Realtime Database**, chỉ đọc Firestore.

---

## 2. Firestore Structure (Chuẩn để WebApp dùng)

```
devices/{deviceId}
  ├── readings/{readingId}
  ├── stats/latest
  ├── stats_5m/{YYYYMMDDHHmm}
  ├── stats_hourly/{YYYYMMDDHH}
  └── stats_daily/{YYYYMMDD}
```

---

## 3. readings/{readingId}
### 1 record đo chi tiết

```ts
{
  salinity: number        // ppt
  temperature: number     // °C
  ph: number

  rawSalinity: number
  rawTemperature: number
  rawPh: number

  batteryPct: number      // %
  batteryVolt: number     // V

  status: "OK" | "WARN" | "ALERT"
  alerts: string[]

  measuredAtSec: number   // epoch seconds (UTC)
  measuredAt: Timestamp  // Firestore Timestamp
  createdAt: Timestamp
}
```

➡️ Dùng cho:
- Table chi tiết
- Debug / lịch sử đầy đủ

---

## 4. stats/latest
### Snapshot mới nhất

```ts
{
  salinity: number
  temperature: number
  ph: number

  batteryPct: number
  batteryVolt: number

  status: "OK" | "WARN" | "ALERT"
  alerts: string[]

  measuredAtSec: number
  measuredAt: Timestamp
  updatedAt: Timestamp
}
```

➡️ Dùng cho **Dashboard realtime card**

---

## 5. stats_5m / stats_hourly / stats_daily
### Aggregate bucket (có AVG sẵn cho WebApp)

Document ID = bucket time:
- 5m: `YYYYMMDDHHmm`
- hourly: `YYYYMMDDHH`
- daily: `YYYYMMDD`

```ts
{
  bucketStartSec: number        // epoch seconds (UTC)
  bucketStart: Timestamp       // Firestore Timestamp

  count: number

  // --- SALINITY ---
  sumSalinity: number
  minSalinity: number
  maxSalinity: number
  avgSalinity: number          

  // --- TEMPERATURE ---
  sumTemperature: number
  minTemperature: number
  maxTemperature: number
  avgTemperature: number       

  // --- PH ---
  sumPh: number
  minPh: number
  maxPh: number
  avgPh: number               

  // --- BATTERY % ---
  sumBatteryPct: number
  minBatteryPct: number
  maxBatteryPct: number
  avgBatteryPct: number        

  // --- BATTERY VOLT ---
  sumBatteryVolt: number
  minBatteryVolt: number
  maxBatteryVolt: number
  avgBatteryVolt: number       

  updatedAt: Timestamp
}
```

### Cách tính AVG (backend)
AVG được **backend tính sẵn** mỗi lần update stats:
```ts
avgTemperature = sumTemperature / count
```

- AVG **không thay thế** sum/count
- sum/min/max/count vẫn là dữ liệu gốc (authoritative)
- avg là **derived field** để WebApp dùng trực tiếp

### Cách dùng ở WebApp
WebApp **NÊN dùng trực tiếp `avg*`**:
```ts
point.y = doc.avgTemperature
```

Không cần tự chia lại ở frontend.

---

---

# 🌐 Firebase WebApp Sample (Query + Chart)

## 1. Firebase init
```ts

// Import the functions you need from the SDKs 
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCsnaMLFs_QkO82sNo6_occGQfjpuGyjVs",
  authDomain: "esp32-iot-demo-temphumi.firebaseapp.com",
  databaseURL: "https://esp32-iot-demo-temphumi-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "esp32-iot-demo-temphumi",
  storageBucket: "esp32-iot-demo-temphumi.firebasestorage.app",
  messagingSenderId: "843392659912",
  appId: "1:843392659912:web:b8c2e674de0ff989b990fd"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

---

## 2. Get latest data (Dashboard)
```ts
import { doc, getDoc } from "firebase/firestore";

const ref = doc(db, "devices/demo_1/stats/latest");
const snap = await getDoc(ref);

if (snap.exists()) {
  const d = snap.data();
  console.log(d.salinity, d.status);
}
```

---

## 3. Query 5-minute chart (Line chart)
```ts
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";

const fromSec = Math.floor(Date.now() / 1000) - 6 * 3600; // last 6h

const q = query(
  collection(db, "devices/demo_1/stats_5m"),
  where("bucketStartSec", ">=", fromSec),
  orderBy("bucketStartSec", "asc")
);

const snap = await getDocs(q);

const points = snap.docs.map(d => {
  const x = d.data();
  return {
    time: x.bucketStart.toDate(),
    salinity: x.sumSalinity / x.count,
    temperature: x.sumTemperature / x.count,
    ph: x.sumPh / x.count
  };
});
```

➡️ Feed `points` cho Chart.js / Recharts / ECharts

---

## 4. Why bucketStartSec + bucketStart?
- `bucketStartSec`: **query nhanh, index nhẹ**
- `bucketStart`: **hiển thị đẹp, đúng timezone**

Firestore **không query range tốt trên Timestamp + timezone**, nên cần `bucketStartSec`.

---

## 5. Timezone note (UTC+7)
- Backend đã normalize bucket theo **UTC+7**
- WebApp chỉ cần:
```ts
bucketStart.toDate().toLocaleString("vi-VN", { hour12: false })
```

---

## 6. Recommended usage summary
| Feature | Collection |
|------|------------|
| Dashboard | `stats/latest` |
| Chart realtime | `stats_5m` |
| Chart day | `stats_hourly` |
| Chart long-term | `stats_daily` |

---



