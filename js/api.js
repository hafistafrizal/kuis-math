// js/api.js
import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const COLLECTION_NAME = "leaderboard";

/**
 * Menyimpan skor pemain ke Firestore
 * Dipanggil oleh quiz.js
 */
export async function kirimSkorDatabase(nama, score, level, timer, operasi) {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      nama: String(nama),
      score: Number(score),
      level: Number(level),
      timer: String(timer),
      operasi: String(operasi),
      createdAt: serverTimestamp()
    });
    return { status: "success", id: docRef.id };
  } catch (error) {
    console.error("Gagal menyimpan skor:", error);
    return { status: "error", message: error.message };
  }
}

/**
 * Mengambil leaderboard dari Firestore
 * Format return disamakan dengan kebutuhan rank.js (top_10 & rank_saya)
 */
export async function ambilDataLeaderboard(level, timer, namaPlayer, operasi) {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("level", "==", Number(level)),
      where("timer", "==", String(timer)),
      where("operasi", "==", String(operasi)),
      orderBy("score", "desc")
    );

    const snapshot = await getDocs(q);
    const semuaData = [];
    snapshot.forEach((doc) => {
      semuaData.push({ id: doc.id, ...doc.data() });
    });

    const top10 = semuaData.slice(0, 10);

    const indexPemain = semuaData.findIndex(
      (item) => item.nama.toLowerCase() === String(namaPlayer).toLowerCase()
    );
    const rankSaya = indexPemain !== -1 ? indexPemain + 1 : "#";

    return {
      status: "success",
      top_10: top10,
      rank_saya: rankSaya
    };
  } catch (error) {
    console.error("Gagal mengambil leaderboard:", error);
    return {
      status: "error",
      message: error.message,
      top_10: [],
      rank_saya: "#"
    };
  }
}