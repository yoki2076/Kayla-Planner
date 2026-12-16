// 把 Firebase 主控台 → 專案設定 → 你的應用程式 → Web 應用程式 的設定貼在這裡。
// 這些值不是機密（會公開在網頁裡），資料安全靠 storage.rules 保護。
// 沒有填寫（保持 YOUR_...）時，網頁會以「純離線模式」運作，不顯示登入。
window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app", // 舊專案可能是 YOUR_PROJECT_ID.appspot.com
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
