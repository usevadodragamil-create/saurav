import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
export const app = initializeApp({
  apiKey: "AIzaSyDnFx_NlZuSEFzA2j6_d_Cfxhk64gPZiAg",
  authDomain: "saurav-b35eb.firebaseapp.com",
  databaseURL: "https://saurav-b35eb-default-rtdb.firebaseio.com",
  projectId: "saurav-b35eb",
  storageBucket: "saurav-b35eb.firebasestorage.app",
  messagingSenderId: "363511172532",
  appId: "1:363511172532:web:34a4dcf39101c7af47f6e1"
});
export const DEFAULTS = { businessName: "Our Business", placeId: "", aspects: ["Service", "Quality", "Cleanliness", "Staff behaviour"], askStaff: true, color: "#5b3df5" };
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
