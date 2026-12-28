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
export async function ambilDataLeaderboard(level, timer, namaPlayer, operasi, skorTerakhir = null) {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("level", "==", Number(level)),
      where("timer", "==", String(timer)),
      where("operasi", "==", String(operasi)),
      orderBy("score", "desc")
    );

    const snapshot = await getDocs(q);
    const semuaDataUnik = [];
    const namaSudahAda = new Set();

    snapshot.forEach((doc) => {
      const data = doc.data();
      const namaKey = String(data.nama || "").trim().toLowerCase();
      if (!namaKey || namaSudahAda.has(namaKey)) return;

      namaSudahAda.add(namaKey);
      semuaDataUnik.push({ id: doc.id, ...data });
    });

    const top10 = semuaDataUnik.slice(0, 10);

    const namaTarget = String(namaPlayer || "").trim().toLowerCase();
    const indexPemain = semuaDataUnik.findIndex(
      (item) => String(item.nama || "").trim().toLowerCase() === namaTarget
    );
    const rankSaya = indexPemain !== -1 ? indexPemain + 1 : "#";

    let rankTerakhir = rankSaya;
    if (skorTerakhir !== null && skorTerakhir !== undefined) {
      const jumlahLebihTinggi = semuaDataUnik.filter(
        (item) => Number(item.score) > Number(skorTerakhir)
      ).length;
      rankTerakhir = jumlahLebihTinggi + 1;
    }

    return {
      status: "success",
      top_10: top10,
      rank_saya: rankSaya,
      rank_terakhir: rankTerakhir
    };
  } catch (error) {
    console.error("Gagal mengambil leaderboard:", error);
    return {
      status: "error",
      message: error.message,
      top_10: [],
      rank_saya: "#",
      rank_terakhir: "#"
    };
  }
}