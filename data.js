/* =====================================================================
   DATA SIMULASI (hardcode) – BayarKita
   Semua data di bawah ini fiktif dan hanya untuk simulasi.
   ===================================================================== */

/* ---------- Tagihan umum ----------
   Format: "nomor": [nama, alamat/periode, pokok, denda, jatuh tempo] */
const billData = {
  // PLN – 6 pelanggan dengan tagihan berbeda (ada yang kena denda)
  pln: {
    "123456789012": ["Budi Santoso",  "Jl. Melati 12, Jakarta Selatan · R1/1300 VA · Des 2026", 172900, 0,     "20 Des 2026"],
    "234567890123": ["Siti Aminah",   "Jl. Kenanga 5, Bandung · R1/900 VA · Des 2026",          345500, 5000,  "15 Des 2026"],
    "345678901234": ["Agus Wijaya",   "Jl. Pahlawan 88, Surabaya · R1/450 VA · Des 2026",        88700, 0,     "22 Des 2026"],
    "456789012345": ["PT Maju Jaya",  "Kawasan Industri Blok C, Bekasi · B2/6600 VA · Des 2026", 1250000, 25000, "10 Des 2026"],
    "567890123456": ["Dewi Kartika",  "Jl. Mawar 3, Yogyakarta · R1/1300 VA · Des 2026",         210300, 0,    "25 Des 2026"],
    "678901234567": ["Hendra Gunawan","Jl. Anggrek 17, Medan · R2/3500 VA · Des 2026",            562400, 12000, "08 Des 2026"]
  },
  // PDAM – 4 pelanggan
  pdam: {
    "3101234567": ["Rahmat Hidayat", "Jl. Cempaka 9, Jakarta · Pakai 18 m³ · Nov 2026",   96500, 0,    "20 Des 2026"],
    "3102345678": ["Lina Marlina",   "Jl. Dahlia 21, Tangerang · Pakai 27 m³ · Nov 2026", 143200, 3000, "12 Des 2026"],
    "3103456789": ["Hotel Sejahtera","Jl. Raya 1, Bogor · Pakai 140 m³ · Nov 2026",       780000, 0,   "28 Des 2026"],
    "3104567890": ["Yusuf Maulana",  "Jl. Flamboyan 4, Depok · Pakai 11 m³ · Nov 2026",   58900, 0,    "26 Des 2026"]
  },
  // Internet – 4 pelanggan
  net: {
    "5001234567": ["Fajar Nugroho", "Paket 30 Mbps · Des 2026",  385000, 0,     "18 Des 2026"],
    "5002345678": ["Maya Putri",    "Paket 50 Mbps · Des 2026",  495000, 10000, "05 Des 2026"],
    "5003456789": ["Kafe Senja",    "Paket 100 Mbps · Des 2026", 890000, 0,     "30 Des 2026"],
    "5004567890": ["Rina Susanti",  "Paket 20 Mbps · Des 2026",  299000, 0,     "21 Des 2026"]
  },
  // Seminar / Event (kode alphanumeric)
  event: {
    "SEM2026A1": ["Seminar AI Nasional",     "Tiket Reguler · 20 Jan 2027",  150000, 0, "15 Jan 2027"],
    "SEM2026B2": ["Workshop UI/UX",          "Tiket Peserta · 25 Jan 2027",  250000, 0, "20 Jan 2027"],
    "WEB2026C3": ["Webinar Cyber Security",  "Tiket Online · 02 Feb 2027",    75000, 0, "30 Jan 2027"]
  },

  /* ---------- SPP / cicilan kuliah ----------
     Setiap NIM (12 digit) punya daftar cicilan sendiri (6–8 item).
     status: "paid" (Lunas) atau "unpaid" (Belum Lunas). code = kode tagihan 15 digit. */
  spp: {
    // Rizky Ramadhan – Teknik Informatika (8 cicilan)
    "230101000001": [
      { id: 1, code: "986248962486434", desc: "Cicilan SPP ke-1 – Semester 20252", amount: 1250000, status: "paid" },
      { id: 2, code: "986248962486435", desc: "Cicilan SPP ke-2 – Semester 20252", amount: 1250000, status: "unpaid" },
      { id: 3, code: "986248962486436", desc: "Cicilan SPP ke-3 – Semester 20252", amount: 1250000, status: "unpaid" },
      { id: 4, code: "986248962486437", desc: "Cicilan SPP ke-4 – Semester 20252", amount: 1250000, status: "unpaid" },
      { id: 5, code: "986248962486438", desc: "Tagihan UTS – Semester 20252",       amount: 250000,  status: "unpaid" },
      { id: 6, code: "986248962486439", desc: "Tagihan UAS – Semester 20252",       amount: 250000,  status: "unpaid" },
      { id: 7, code: "986248962486440", desc: "Biaya Praktikum – Semester 20252",   amount: 500000,  status: "unpaid" },
      { id: 8, code: "986248962486441", desc: "Biaya Perpustakaan – Semester 20252",amount: 150000,  status: "unpaid" }
    ],
    // Dewi Lestari – Sistem Informasi, penerima beasiswa 40% (7 cicilan)
    "220202000002": [
      { id: 1, code: "986248962490101", desc: "Cicilan SPP ke-1 (Beasiswa) – Semester 20252", amount: 750000, status: "paid" },
      { id: 2, code: "986248962490102", desc: "Cicilan SPP ke-2 (Beasiswa) – Semester 20252", amount: 750000, status: "paid" },
      { id: 3, code: "986248962490103", desc: "Cicilan SPP ke-3 (Beasiswa) – Semester 20252", amount: 750000, status: "unpaid" },
      { id: 4, code: "986248962490104", desc: "Tagihan UTS – Semester 20252",                  amount: 200000, status: "unpaid" },
      { id: 5, code: "986248962490105", desc: "Tagihan UAS – Semester 20252",                  amount: 200000, status: "unpaid" },
      { id: 6, code: "986248962490106", desc: "Biaya Praktikum – Semester 20252",              amount: 400000, status: "unpaid" },
      { id: 7, code: "986248962490107", desc: "Biaya Perpustakaan – Semester 20252",           amount: 150000, status: "unpaid" }
    ],
    // Ahmad Fauzi – Manajemen (6 cicilan)
    "240303000003": [
      { id: 1, code: "986248962495201", desc: "Cicilan SPP ke-1 – Semester 20252", amount: 1000000, status: "unpaid" },
      { id: 2, code: "986248962495202", desc: "Cicilan SPP ke-2 – Semester 20252", amount: 1000000, status: "unpaid" },
      { id: 3, code: "986248962495203", desc: "Cicilan SPP ke-3 – Semester 20252", amount: 1000000, status: "unpaid" },
      { id: 4, code: "986248962495204", desc: "Tagihan UTS – Semester 20252",       amount: 200000,  status: "unpaid" },
      { id: 5, code: "986248962495205", desc: "Tagihan UAS – Semester 20252",       amount: 200000,  status: "unpaid" },
      { id: 6, code: "986248962495206", desc: "Biaya Kegiatan Mahasiswa – Semester 20252", amount: 100000, status: "unpaid" }
    ]
  }
};

const BILL = billData;          // alias untuk tagihan umum (pln, pdam, net, event)
const SPP  = billData.spp;      // alias data SPP per NIM
const MHS  = { "230101000001": "Rizky Ramadhan", "220202000002": "Dewi Lestari", "240303000003": "Ahmad Fauzi" };
// Ubah data SPP satu NIM menjadi daftar siap render (menambah nim & nomor urut)
const sppList = nim => SPP[nim].map((x, i) => ({ ...x, nim, no: i + 1 }));

// Metadata kategori tagihan: [nama, deskripsi, ikon, label input]
const BT = {
  pln:   ["PLN", "Listrik pascabayar", "⚡", "ID Pelanggan / Nomor Referensi PLN"],
  pdam:  ["PDAM", "Air bersih", "💧", "ID Pelanggan PDAM"],
  net:   ["Internet", "WiFi & broadband", "📶", "Nomor Pelanggan Internet"],
  event: ["Seminar/Event", "Tiket acara", "🎫", "Kode Referensi Event"]
};

/* ---------- Mapping prefix nomor HP → provider (dipakai untuk deteksi & validasi otomatis) ---------- */
const PREFIX = {
  "0811":"Telkomsel","0812":"Telkomsel","0813":"Telkomsel","0821":"Telkomsel","0822":"Telkomsel","0823":"Telkomsel","0851":"Telkomsel","0852":"Telkomsel","0853":"Telkomsel",
  "0817":"XL Axiata","0818":"XL Axiata","0819":"XL Axiata","0859":"XL Axiata","0877":"XL Axiata","0878":"XL Axiata",
  "0814":"Indosat Ooredoo","0815":"Indosat Ooredoo","0816":"Indosat Ooredoo","0855":"Indosat Ooredoo","0856":"Indosat Ooredoo","0857":"Indosat Ooredoo","0858":"Indosat Ooredoo",
  "0895":"Tri (Three)","0896":"Tri (Three)","0897":"Tri (Three)","0898":"Tri (Three)","0899":"Tri (Three)",
  "0881":"Smartfren","0882":"Smartfren","0883":"Smartfren","0884":"Smartfren","0885":"Smartfren","0886":"Smartfren","0887":"Smartfren","0888":"Smartfren","0889":"Smartfren",
  "0831":"Axis","0832":"Axis","0833":"Axis","0838":"Axis"
};
// Daftar provider: [nama, singkatan logo, warna logo]; elemen ke-4 (daftar prefix) diturunkan dari PREFIX
const PROV = [["Telkomsel","TS","#e53935"],["XL Axiata","XL","#1e56c8"],["Indosat Ooredoo","IOH","#f5a800"],["Tri (Three)","Tri","#7c4dff"],["Smartfren","SF","#d81b2a"],["Axis","AX","#9c27b0"]];
PROV.forEach(p => p.push(Object.keys(PREFIX).filter(k => PREFIX[k] === p[0]).sort()));

const PKG = [["Data 3GB / 7 hari",25000],["Data 8GB / 30 hari",50000],["Data 15GB / 30 hari",75000],["Data Unlimited Apps / 30 hari",99000],["Data 30GB / 30 hari",120000]];
const NOMS = [10000, 25000, 50000, 100000, 200000, "custom"], FEE = 1500;
const METH = { va: "Virtual Account", qris: "QRIS", teller: "Teller / Kasir" };
