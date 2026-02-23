# wsn-wa — Water Quality Monitoring (Full-stack)

WebApp cho senior thesis: **Design of a full-stack web application for a battery-powered wireless sensor network**.

## Firebase data structure
WebApp đọc Firestore theo contract:
- `devices/{deviceId}/stats/latest`
- `devices/{deviceId}/stats_5m`, `stats_hourly`, `stats_daily`

(Chi tiết nằm trong `docs/web_app_api_contract_and_firebase_sample.md`.)

## Chạy local (siêu cụ thể)
### 1) Giải nén & mở terminal tại thư mục project
```bash
cd wsn-wa
```

### 2) Cài dependencies
```bash
npm install
```

### 3) Tạo .env
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 4) Chạy dev
```bash
npm run dev
```

- Frontend: http://localhost:5173  
- Backend: http://localhost:8080  

## Admin login
- http://localhost:5173/login
- mặc định: `admin / admin123` (đổi trong `backend/.env`)

## Build & chạy production
```bash
npm run build
npm start
```

## Push lên GitHub bằng terminal (repo của bạn)
Repo: `https://github.com/DaisySmile11/wsn-wa.git`

```bash
git init
git add .
git commit -m "init wsn-wa"
git remote add origin https://github.com/DaisySmile11/wsn-wa.git
git branch -M main
git push -u origin main
```

> Nếu GitHub hỏi password: dùng Personal Access Token.

## Deploy Render (gợi ý)
- Build Command:
```bash
npm install && npm run build
```
- Start Command:
```bash
npm start
```
- Env (Render): `JWT_SECRET`, `ADMIN_USER`, `ADMIN_PASS`
