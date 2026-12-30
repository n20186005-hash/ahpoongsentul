import React from "react";
import { topicUrl, type TopicLang } from "../lib/topics";
import { farmSlug } from "../lib/sentulGuide";

const stops = {
  T: ["Taman Budaya", "taman-budaya"],
  P: ["Taman Patung", "eco-art-park"],
  B: ["Taman Bambu", "eco-art-park"],
  E: ["Taman Energi", "eco-art-park"],
  K: ["Kopi Tubing Sentul", "kafe-tepi-sungai"],
  A: ["Ah Poong", "menu-makanan"],
  M: ["AEON Mall Sentul City", "mal-terdekat"],
  F: ["Sentulfresh · Kolam", farmSlug],
  D: ["Sentulfresh · Sapi", farmSlug],
} as const;

type Leg = [keyof typeof stops, string, string];
type Route = [string, string, string, string, [Leg, Leg, Leg]];
const routes: Route[] = [
  ["#964126", "Seni & rasa", "Art & food", "3–4", [
    ["T", "Mulai pukul 09.00 di Jl. Siliwangi 1. Sisihkan 60–75 menit untuk acara seni yang sudah dikonfirmasi. Tanyakan tarif dan pesan sesi sebelum berangkat.", "Start at 09:00 on Jl. Siliwangi 1. Allow 60–75 minutes for a confirmed arts event. Ask for the fee and reserve the session before leaving."],
    ["P", "Mobil ke Eco Art Park, beri waktu 20–35 menit termasuk parkir. Menjelang siang, luangkan 25–35 menit untuk melihat bahan patung dari dekat. Cek akses dan biaya pameran di pintu.", "Allow 20–35 minutes by car to Eco Art Park including parking. Spend 25–35 minutes late in the morning looking at the materials used in the sculptures. Check access and exhibit charges at the gate."],
    ["A", "Jalan 10–20 menit mengikuti petunjuk ke pasar. Sisihkan 45–60 menit untuk makan siang. Bandingkan bumbu dua warung sebelum memesan dan bayar sesuai menu.", "Follow market signs on foot for 10–20 minutes. Allow 45–60 minutes for lunch. Compare the seasonings at two stalls before ordering and pay menu prices."]
  ]],
  ["#216644", "Alam & energi", "Nature & energy", "2–3", [
    ["B", "Mulai di Eco Art Park sekitar 10.00. Minta petugas menunjukkan jalur bambu yang dibuka dan cek biaya masuk. Selama 20–30 menit, amati cahaya yang lolos di antara rumpun.", "Begin at Eco Art Park around 10:00. Ask staff which bamboo path is open and check entry charges. Spend 20–30 minutes watching light pass through the clumps."],
    ["E", "Jalan 5–15 menit di jalur taman. Menjelang siang, gunakan 20–30 menit untuk membandingkan bagian teduh dan terbuka. Cek biaya sebelum mencoba alat peraga.", "Walk 5–15 minutes on park paths. Spend 20–30 minutes before noon comparing shaded and exposed areas. Check for fees before trying any exhibits."],
    ["A", "Jalan 5–15 menit lewat akses resmi. Saat makan siang, sisihkan 45–60 menit dan beli makanan per porsi. Bila jalur ditutup, minta arah ke pintu pasar tanpa memotong taman.", "Walk 5–15 minutes via the signed approach. Spend 45–60 minutes over lunch and buy individual portions. If paths close, ask for the market entrance and avoid shortcuts through the park."]
  ]],
  ["#185a86", "Tepi sungai", "River views", "1½–2½", [
    ["E", "Mulai sekitar 15.00 di sisi taman dekat akses jembatan. Cek izin dan biaya di gerbang. Gunakan 10–15 menit untuk melihat aliran air dari darat tanpa berhenti di jembatan.", "Start around 15:00 on the park side near the bridge approach. Check access and fees at the gate. Spend 10–15 minutes watching the water from land and keep the bridge clear."],
    ["K", "Jalan 5–15 menit mengikuti papan restoran. Luangkan 20–30 menit sore hari untuk minum dan memotret pantulan dari tempat duduk. Cek harga dan ketersediaan meja sebelum memesan.", "Follow restaurant signs for 5–15 minutes on foot. Take 20–30 minutes in the afternoon for a drink and photos of reflections from your seat. Check prices and table availability before ordering."],
    ["A", "Jalan 5–15 menit ke area kuliner. Beri waktu 40–55 menit untuk makan lebih awal sebelum gelap. Bayar pesanan langsung dan lewati wahana air.", "Walk 5–15 minutes to the food court. Allow 40–55 minutes for an early meal before dark. Pay for your order and skip the water rides."]
  ]],
  ["#734594", "Bersama anak", "With children", "4–5", [
    ["T", "Mulai pukul 09.00. Pilih satu wahana selama 60–90 menit. Tanyakan batas tinggi, harga satuan dan giliran sebelum membeli tiket anak.", "Start at 09:00. Pick one activity for 60–90 minutes. Ask about height limits, individual prices and session times before buying a child’s ticket."],
    ["M", "Naik mobil 15–30 menit ke mal. Setelah pukul 10.00, ambil jeda 35–50 menit di dalam ruangan. Tidak perlu memesan sesi untuk belanja di supermarket. Hitung parkir terpisah.", "Allow 15–30 minutes by car to the mall. After 10:00 take a 35–50 minute indoor break. Supermarket shopping needs no activity booking. Budget separately for parking."],
    ["A", "Mobil 10–25 menit ke pintu pasar. Saat makan siang sisihkan 50–70 menit. Pesan porsi kecil dahulu dan dudukkan anak di sisi dalam, jauh dari air.", "Allow 10–25 minutes by car to the market entrance. Spend 50–70 minutes at lunch. Buy small portions first and seat children on the inland side, away from the water."]
  ]],
  ["#874f09", "Kampung Cijulang", "Cijulang farm", "3–4", [
    ["F", "Mulai di kolam ikan saat sesi pagi akhir pekan yang dikonfirmasi. Alokasikan 15–25 menit dari tur berbayar. Pesan paket keluarga langsung setelah memastikan kuota.", "Begin at the fish pond during a confirmed weekend morning session. Allow 15–25 minutes of the paid tour. Book the family package directly after checking capacity."],
    ["D", "Ikuti pemandu ke kandang sapi perah, sisihkan 5–15 menit untuk berpindah dan 20–30 menit untuk pengamatan pagi dalam paket yang sama. Urutan mengikuti petugas.", "Follow the guide to the dairy barn. Allow 5–15 minutes to move and 20–30 minutes for morning observation on the same package. Staff decide the order."],
    ["A", "Sesudah tur, naik mobil 20–40 menit ke pasar. Sisihkan 45–60 menit untuk makan siang yang dibayar terpisah. Atur jemputan di gerbang sebelum tur dimulai.", "After the tour allow 20–40 minutes by car to the market. Leave 45–60 minutes for a separately paid lunch. Arrange gate pickup before the tour starts."]
  ]]
];

export function FarmContact() {
  return <p><a href="https://www.instagram.com/sentulfresh/">@sentulfresh</a> · <a href="https://radarbogor.jawapos.com/wisata/2611030028/wisata-edukasi-di-bogor-sentulfresh-education-farm-bikin-anak-betah-bisa-perah-susu-sapi">Radar Bogor</a></p>;
}

export function SentulRoutes({ language }: { language: TopicLang }) {
  const id = language === "id";
  const name = (code: keyof typeof stops) =>
    !id && code === "F" ? "Sentulfresh · Pond" :
    !id && code === "D" ? "Sentulfresh · Dairy" : stops[code][0];
  return <div style={{ overflowWrap: "anywhere", lineHeight: 1.65 }}>
    <figure style={{ margin: "1rem auto", maxWidth: 520 }}>
      <svg viewBox="0 0 334 500" role="img" style={{width:"100%",height:"auto"}} fill="#163e37" aria-label={id ? "Peta lima rute Sentul" : "Five Sentul routes"}>
        <title>{id ? "Posisi di Sentul dan urutan lima rute" : "Sentul orientation and five route sequences"}</title>
        <rect width="334" height="500" rx="16" fill="#f7f2df"/>
        <path d="M34 12 Q4 45 29 70 T19 126" stroke="#91cdd5" fill="none" strokeWidth="8"/>
        <path d="M296 44V14l-5 10m5-10 5 10" fill="none" stroke="#163e37" strokeWidth="2"/>
        <g fontSize="13" fontWeight="bold">
          <text x="289" y="59">{id ? "U" : "N"}</text>
          <circle cx="36" cy="62" r="5"/><text x="46" y="59">Eco Art Park</text>
          <text x="46" y="75">Ah Poong</text>
          <circle cx="158" cy="38" r="5"/><text x="168" y="42">AEON Mall</text>
          <circle cx="287" cy="98" r="5"/><text x="181" y="102">Taman Budaya</text>
          <rect x="41" y="90" width="127" height="40" rx="7" fill="#e6dfc9"/>
          <text x="49" y="106">Cijulang · F / D</text>
          <text x="49" y="122">{id ? "Lokasi terpisah" : "Separate inset"}</text>
        </g>
        {routes.map(([color,indo,en,hours,legs],i) =>
          <g key={color} transform={`translate(0 ${151+i*69})`} fill={color}>
            <text x="12" y="0" fontWeight="bold" fontSize="14">{i+1} · {id ? indo : en}</text>
            <text x="320" y="0" textAnchor="end" fontSize="13">{hours}{id ? " jam" : " h"}</text>
            <path d="M54 20 Q110 34 167 20 T280 20" stroke={color} strokeDasharray="6 4" strokeWidth="3" fill="none"/>
            {legs.map(([code],j) => <g key={code} transform={`translate(${54+113*j} 20)`} textAnchor="middle">
              <circle r="12"/><text y="5" fill="white" fontWeight="bold" fontSize="14">{code}</text>
              <text y="30" fontSize="12">{code==="K" ? "Kopi Tubing" : code==="M" ? "AEON Mall" : name(code).split(" · ").pop()}</text>
            </g>)}
          </g>)}
      </svg>
      <figcaption>{id ? "Bagian atas menunjukkan posisi umum. Baca baris dari kiri ke kanan untuk urutan, bukan petunjuk jalan. F dan D berada di Sentulfresh." : "The top panel shows relative positions. Read each row left to right for visit order only. F and D are at Sentulfresh."}</figcaption>
    </figure>
    <p>{id ? "Waktu adalah anggaran dari titik pertama hingga penjemputan di pasar, termasuk jeda dan antrean biasa. Tambahkan perjalanan pulang sesuai lalu lintas. Pastikan akses taman dan jembatan dengan petugas hari itu. Lewati bagian yang ditutup." : "Times are planning allowances from the first stop to market pickup, including breaks and ordinary queues. Add the return drive based on traffic. Check park and bridge access with staff that day. Skip any closed section."}</p>
    {routes.map(([color,indo,en,hours,legs],i) =>
      <section className="topic-block" key={color} style={{borderTop:"3px solid "+color,paddingTop:16,marginTop:28}}>
        <h2>{i+1} · {id ? indo : en} · {hours}{id ? " jam" : " h"}</h2>
        <ol style={{listStyle:"decimal",paddingInlineStart:"1.5em"}}>
          {legs.map(([code,a,b]) => <li key={code} style={{marginBottom:16}}>
            <a style={{textDecoration:"underline"}} href={topicUrl(stops[code][1], language)}>{code} · {name(code)}</a>
            <p>{id ? a : b}</p>
          </li>)}
        </ol>
      </section>)}
    <div className="topic-block">
      <h2>{id ? "Kereta dan perjalanan pulang" : "Train and return journey"}</h2>
      <p>{id ? "Dari Jakarta Kota pilih KRL tujuan Bogor. Cek perjalanan pergi dan kereta pulang di C-Access. Di Stasiun Bogor pesan mobil ke titik pertama, lalu sepakati pintu jemput untuk kembali ke stasiun. Simpan pin dan tangkapan layar saat masih ada sinyal." : "From Jakarta Kota choose a Bogor-bound KRL. Check both trains in C-Access. At Bogor station book a car to the first stop and agree on a pickup gate for the trip back to the station. Save pins and screenshots while connected."}</p>
      <p><a href="https://www.kci.id/">C-Access</a> · <a href="https://www.commuterline.id/files/download/documents/Pedoman-Naik-KRL-KAI-Commuter_compressed.pdf">KAI Commuter · PDF</a> · <a href="https://www.sentulcity.co.id/news/read/Nggak-Perlu-Pusing%21-Cek-Rute-Praktis-Menuju-AEON-Mall-Sentul-City-Menggunakan-Transportasi-Umum">Sentul City · KRL</a> · <a href={topicUrl("grab-gojek", language)}>Grab / Gojek</a></p>
      <h2>{id ? "Cek sebelum keluar" : "Before you leave"}</h2>
      <p><a href="https://www.tamanbudaya.co.id/faq">Taman Budaya</a> {id ? "mencantumkan jam wahana dan toko 09.00–17.00, kuliner 09.00–22.00. Jadwal acara terpisah." : "lists activities and shops from 09:00 to 17:00 and dining from 09:00 to 22:00. Events run separately."} <a href="https://aeonmall-sentulcity.com/en/mallguide_03.php">AEON</a> · {id ? "supermarket dan Food Terrace" : "supermarket and Food Terrace"} 10:00–22:00.</p>
      <p>{id ? "Cek jam pasar dan warung pilihan pada hari kunjungan melalui " : "Check market and stall hours on the day via "}<a href="https://www.instagram.com/ahpoongfoodmarket/">@ahpoongfoodmarket</a>. {id ? "Tanyakan apakah QRIS tersedia dan bawa rupiah untuk cadangan. Simpan salinan paspor, dokumen masuk dan asuransi secara luring. Minta izin sebelum memotret pedagang." : "Ask whether QRIS is accepted and carry rupiah as backup. Keep offline copies of passport, entry documents and insurance. Ask before photographing vendors."}</p>
      <p><a href="https://siaga112.bogorkab.go.id/kontak">{id ? "Darurat Kabupaten Bogor" : "Bogor Regency emergencies"} · 112</a> · <a href="https://www.sentulcity.co.id/news/read/Ah-Poong-Food-Market%3A-Destinasi-Kuliner-Ikonik-di-Sentul-City">Sentul City · Ah Poong</a> · <a href="https://liburananak.com/gardens/detail/ecoartpark-sentul.html">Eco Art Park · Liburan Anak</a></p>
    </div>
  </div>;
}
