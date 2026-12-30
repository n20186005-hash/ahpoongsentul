import type { TopicContent } from "./topics.id";

export const mapSlug = "sentul-travel-map";
export const farmSlug = "sentulfresh-farm";

export function sentulGuide(slug: string, lang: "id" | "en"): TopicContent | null {
  const id = lang === "id";
  const updated = id ? "Ditinjau 30 Desember 2026 · WIB" : "Reviewed 30 December 2026 · Local time (WIB)";
  if (slug === farmSlug) return {
    title: "Sentulfresh Education Farm",
    metaTitle: id ? "Sentulfresh dan Ah Poong | Kunjungan keluarga" : "Sentulfresh and Ah Poong | Family farm visits",
    metaDescription: id ? "Rencanakan tur keluarga di Cijulang. Cek giliran pemandu, akses mobil dan waktu makan di Ah Poong." : "Plan a guided visit in Cijulang. Check family sessions, car access and when to leave for lunch at Ah Poong.",
    h1: id ? "Dari peternakan Sentulfresh ke meja makan di Ah Poong" : "From Sentulfresh farm to lunch at Ah Poong",
    lead: id ? "Cari Sentulfresh Edufarm di Kampung Cijulang, Cadasngampar, Sukaraja. Minta pin gerbang dari pemandu sebelum memesan mobil." : "Look for Sentulfresh Edufarm in Kampung Cijulang, Cadasngampar, Sukaraja. Get the gate pin from your guide before booking a car.",
    updated, facts: [],
    sections: id ? [
      { heading: "Pastikan ada sesi keluarga", body: "Tanyakan jadwal Sabtu atau Minggu pagi, jumlah minimum peserta, biaya untuk seluruh keluarga dan jam selesai. Kunjungan rombongan sekolah bisa menutup sesi keluarga. Tunggu konfirmasi sebelum berangkat." },
      { heading: "Ikuti urutan pemandu", body: "Di kolam, perhatikan cara ikan mencari makan. Di kandang sapi perah, tanyakan bagaimana susu didinginkan. Jangan memberi pakan sendiri. Cuci tangan dengan sabun sebelum makan dan bawa alas kaki cadangan." }
    ] : [
      { heading: "Check for a family session", body: "Ask about Saturday or Sunday morning, minimum group size, the full family price and the finish time. School groups can displace family visits. Wait for confirmation before setting off." },
      { heading: "Follow the guide’s order", body: "Watch how the fish find food at the pond. At the dairy barn, ask how milk is cooled. Leave feeding to the guide. Wash hands with soap before eating and bring spare shoes." }
    ],
    faqs: id ? [{q:"Bisa langsung ke kandang?",a:"Tunggu pemandu di titik temu. Minta pengemudi kembali ke sana setelah tur agar tidak perlu mencari mobil di jalan kampung."}] : [{q:"Can we go straight to the barn?",a:"Wait for the guide at the meeting point. Arrange pickup there after the tour so you can avoid looking for a car on village roads."}]
  };
  if (slug !== mapSlug) return null;
  return {
    title: id ? "Peta lima rute Sentul" : "Five Sentul routes",
    metaTitle: id ? "Peta wisata Sentul | 5 rute ke Ah Poong" : "Sentul travel map | 5 routes to Ah Poong",
    metaDescription: id ? "Pilih satu dari lima rute Sentul ke Ah Poong. Bandingkan waktu jalan kaki, akses KRL, jadwal keluarga dan pilihan saat hujan." : "Choose one of five Sentul routes to Ah Poong. Compare walking time, rail connections, farm sessions and rainy-day options.",
    h1: id ? "Lima cara menikmati Sentul dan makan di Ah Poong" : "Five ways to explore Sentul and eat at Ah Poong",
    lead: id ? "Berapa lama sebelum makan siang? Pilih seni atau alam untuk jalan santai, tepian sungai untuk foto, rute keluarga untuk jeda di dalam ruangan, atau pagi di peternakan Cijulang. Sentul berada di pedalaman, jadi jalur air mengikuti suasana sungai." : "How long until lunch? Choose art or nature for a stroll, river views for photos, the family route for an indoor break or Cijulang for a morning on the farm. Inland Sentul gets its waterside views from the river.",
    updated, facts: [], sections: [],
    faqs: id ? [
      {q:"Hanya ada dua jam, pilih yang mana?",a:"Pilih rute 3 bila akses kering. Jika antrean panjang, langsung makan di pasar dan lihat sungai dari tempat duduk."},
      {q:"Apakah KRL berhenti di Ah Poong?",a:"Tidak. Turun di Bogor lalu lanjut dengan mobil. Untuk meminimalkan perpindahan, pilih rute 2 atau 3."},
      {q:"Haruskah naik perahu untuk melihat sungai?",a:"Tidak. Tetap di area makan yang terbuka untuk umum. Jika hujan deras, pindah ke dalam bangunan dan hindari jembatan."},
      {q:"Bisa datang ke peternakan tanpa konfirmasi?",a:"Sebaiknya hubungi pemandu dahulu karena jadwal rombongan bisa menggantikan sesi keluarga. Pilih rute 4 jika penuh."}
    ] : [
      {q:"Which route works in two hours?",a:"Choose route 3 if access is dry. If queues build up, go straight to the market and enjoy the river from your table."},
      {q:"Does the KRL stop at Ah Poong?",a:"No. Get off at Bogor and continue by car. Routes 2 and 3 keep transfers to a minimum."},
      {q:"Do I need a boat for river views?",a:"No. Stay in public dining areas. In heavy rain move inside a building and avoid bridges."},
      {q:"Can we turn up at the farm unannounced?",a:"Check with the guide first because group bookings can replace family sessions. Choose route 4 if the farm is full."}
    ]
  };
}
