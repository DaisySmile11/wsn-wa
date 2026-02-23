# How to Setup Firebase for Web App

This guide explains how frontend developers can **connect a web application to Firebase Firestore** to read data from the ESP32 IoT system.

> This setup is **read-only** and intended for dashboards / monitoring UI.

---

## 1. Prerequisites

- Access to the Firebase project (Viewer role is sufficient)
- Node.js installed (v16+ recommended)
- A web project (HTML/JS, React, Vue, etc.)

---

## 2. Create (or Get) Firebase Web App

1. Go to **Firebase Console**
2. Select the project (e.g. `esp32-iot-demo-temphumi`)
3. Click ⚙️ **Project settings** → tab **General**
4. Scroll to **Your apps** section

### If no Web App exists
- Click **</> Add app**
- Choose **Web**
- App name: anything (e.g. `web-dashboard`)
- Firebase Hosting: ❌ Not required

---

## 3. Copy Firebase Web Config

After creating (or selecting) the Web App, Firebase will show a config object:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};
```

👉 This config is **public** and safe to use in frontend code.

---

## 4. Install Firebase SDK

```bash
npm install firebase
```

---

## 5. Initialize Firebase in Web App

Create a file `firebase.js`:

```js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  appId: "1:1234567890:web:abcdef123456",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

> Only `apiKey`, `authDomain`, `projectId`, and `appId` are required for Firestore read access.

---

## 6. Verify Firestore Access

1. Go to **Firestore Database → Data** in Firebase Console
2. Confirm data exists under:

```
devices/{deviceId}/stats/latest
devices/{deviceId}/readings
```

3. Ensure Firestore **Security Rules** allow read access for web clients

---

## 7. Common Issues

### ❌ Permission denied
- Firestore Rules may be blocking reads
- Ensure rules allow `read: true` (for demo)

### ❌ Firebase config error
- Double-check copied config values
- Ensure correct project is selected

---

## 8. Notes for Demo & Production

- Firebase Web API keys are **not secret**
- Security is enforced via **Firestore Rules**, not API keys
- For demo purposes, web access is read-only

---

**End of Setup Guide**

