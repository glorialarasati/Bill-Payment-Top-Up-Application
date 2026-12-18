/* ============ STATE + localStorage ============ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rp=n=>"Rp"+Number(n).toLocaleString("id-ID");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=n=>Array.from({length:n},()=>Math.floor(Math.random()*10)).join("");
const now=()=>new Date().toLocaleString("id-ID",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
let S;try{S=JSON.parse(localStorage.getItem("bk"))}catch(e){}
S=S||{bal:2750000,tx:[],paid:{},theme:"dark"};
const save=()=>{try{localStorage.setItem("bk",JSON.stringify(S))}catch(e){}paint()};
function toast(m,t=""){const e=document.createElement("div");e.className="toast "+t;e.textContent=m;$("#toasts").append(e);setTimeout(()=>e.remove(),3400)}

/* ============ NAVIGASI (SPA) ============ */
function go(v){$$(".view").forEach(e=>e.classList.toggle("on",e.id==="v-"+v));
 $$("#nav button").forEach(b=>b.dataset.go===v?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
 scrollTo(0,0);paint()}
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){e.preventDefault();go(g.dataset.go)}});

/* ============ RENDER GLOBAL ============ */
function paint(){
 document.documentElement.dataset.theme=S.theme;
 $("#balChip").textContent=rp(S.bal);$("#balBig").textContent=rp(S.bal);
 const ok=S.tx.reduce((a,t)=>a+t.total,0);
 $("#balNote").textContent=`Total pembayaran simulasi tercatat: ${rp(ok)} dari ${S.tx.length} transaksi berhasil.`;
 $("#recent").innerHTML=S.tx.slice(0,3).map(t=>`<div class="rec"><div><b>${esc(t.title)}</b><small>${esc(t.dest)} · ${esc(t.time)}</small></div><div class="amt">−${rp(t.total)}<br><span class="badge">BERHASIL</span></div></div>`).join("")||'<p class="sub">Belum ada transaksi. Coba bayar tagihan pertama Anda.</p>';
 renderHist()}
$("#theme").onclick=()=>{S.theme=S.theme==="dark"?"light":"dark";save()};
$("#topup").onclick=()=>{S.bal+=500000;save();toast("Top up simulasi Rp500.000 berhasil")};
$("#today").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+" · Semua layanan di bawah ini adalah simulasi tanpa uang sungguhan.";
$("#quick").innerHTML=Object.entries(BT).map(([k,v])=>`<button class="tile" data-bt="${k}"><span class="ico">${v[2]}</span><span><b>${v[0]}</b><small>${v[1]} · cek tagihan</small></span></button>`).join("");
document.addEventListener("click",e=>{
 const q=e.target.closest("[data-bt]");if(q){selType(q.dataset.bt);go("bill")}
});

/* ============ A. TAGIHAN UMUM ============ */
let bt="pln";
$("#btypes").innerHTML=Object.entries(BT).map(([k,v])=>`<button class="tile" data-t="${k}"><span class="ico">${v[2]}</span><b>${v[0]}</b></button>`).join("");
$("#btypes").onclick=e=>{const b=e.target.closest("[data-t]");if(b)selType(b.dataset.t)};
function selType(t){bt=t;$$("#btypes .tile").forEach(b=>b.classList.toggle("on",b.dataset.t===t));
 $("#billLbl").innerHTML=BT[t][3]+' <span style="color:var(--rd)">*</span>';
 $("#billHint").textContent=t==="event"?"8–12 karakter huruf/angka (alphanumeric).":"8–12 digit angka. Divalidasi langsung saat mengetik.";
 $("#billNo").value="";$("#billNo").placeholder=t==="event"?"Masukkan kode referensi":"Masukkan nomor pelanggan";$("#billNo").inputMode=t==="event"?"text":"numeric";
 $("#billRes").innerHTML="";$("#billErr").textContent=""}
const billOk=v=>(bt==="event"?/^[A-Za-z0-9]{8,12}$/:/^\d{8,12}$/).test(v);
$("#billNo").oninput=()=>{const v=$("#billNo").value.trim();const bad=v&&!billOk(v);$("#billNo").classList.toggle("bad",!!bad);
 $("#billErr").textContent=bad?(bt==="event"?"Gunakan 8–12 huruf/angka tanpa spasi.":"Hanya angka, panjang 8–12 digit."):""};
$("#billNo").onkeydown=e=>e.key==="Enter"&&checkBill();$("#billBtn").onclick=checkBill;
function checkBill(){const v=$("#billNo").value.trim();
 if(!billOk(v)){$("#billErr").textContent="Nomor tidak valid. "+(bt==="event"?"Gunakan 8–12 huruf/angka.":"Gunakan 8–12 digit angka.");$("#billNo").classList.add("bad");return}
 $("#billRes").innerHTML='<div class="sk"></div>';$("#billBtn").disabled=true;
 setTimeout(()=>{$("#billBtn").disabled=false;const d=BILL[bt][v];
  if(!d){$("#billRes").innerHTML="";$("#billErr").textContent="Nomor tidak ditemukan. Periksa kembali nomor Anda.";toast("Tagihan tidak ditemukan","err");return}
  const tot=d[2]+d[3];
  $("#billRes").innerHTML=`<div class="card pv"><h2 style="margin-bottom:8px">Hasil Cek Tagihan ${BT[bt][0]}</h2>
   <div><span>Nama Pelanggan</span><b>${esc(d[0])}</b></div><div><span>Alamat / Periode</span><b>${esc(d[1])}</b></div>
   <div><span>Tagihan Pokok</span><b>${rp(d[2])}</b></div><div><span>Denda</span><b>${rp(d[3])}</b></div><div><span>Jatuh Tempo</span><b>${d[4]}</b></div>
   <div class="t"><span>Total yang harus dibayar</span><b>${rp(tot)}</b></div><button class="btn pri" id="payBill" style="margin-top:12px">Bayar Sekarang</button></div>`;
  $("#payBill").onclick=()=>checkout({title:"Tagihan "+BT[bt][0],type:"Tagihan Umum",dest:v,name:d[0],total:tot,
   items:[["Layanan",BT[bt][0]],["No. Pelanggan",v],["Nama",d[0]],["Periode",d[1]],["Pokok",rp(d[2])],["Denda",rp(d[3])]]});
  toast("Tagihan ditemukan","")},900)}

/* ============ B. SPP / KULIAH ============ */
let sm="nim";
function setSm(m){sm=m;$$("[data-sm]").forEach(b=>b.classList.toggle("on",b.dataset.sm===m));
 $("#sppLbl").innerHTML=(m==="nim"?"Nomor Induk Mahasiswa (NIM)":"Kode Tagihan")+' <span style="color:var(--rd)">*</span>';
 $("#sppHint").textContent=m==="nim"?"Tepat 12 digit angka. Validasi real-time saat mengetik.":"15 digit angka. Validasi real-time saat mengetik.";
 $("#sppNo").value="";$("#sppNo").placeholder=m==="nim"?"Masukkan NIM 12 digit":"Masukkan kode tagihan 15 digit";$("#sppRes").innerHTML="";$("#sppErr").textContent="";
 $("#sppBtn").textContent=m==="nim"?"🔍 Lihat Cicilan":"🔍 Cek Kode";}
document.querySelector(".tabs").onclick=null;
$$("[data-sm]").forEach(b=>b.onclick=()=>setSm(b.dataset.sm));
const sppOk=v=>(sm==="nim"?/^\d{12}$/:/^\d{15}$/).test(v);
$("#sppNo").oninput=()=>{const v=$("#sppNo").value.trim();$("#sppNo").classList.toggle("bad",!!v&&!sppOk(v));
 $("#sppErr").textContent=v&&!sppOk(v)?(sm==="nim"?"NIM harus tepat 12 digit angka ("+v.length+"/12).":"Kode tagihan harus 15 digit angka ("+v.length+"/15)."):""};
$("#sppNo").onkeydown=e=>e.key==="Enter"&&checkSpp();$("#sppBtn").onclick=checkSpp;
function checkSpp(){const v=$("#sppNo").value.trim();
 if(!sppOk(v)){$("#sppErr").textContent=sm==="nim"?"Masukkan NIM 12 digit angka.":"Masukkan kode tagihan 15 digit angka.";return}
 $("#sppRes").innerHTML='<div class="sk"></div>';
 setTimeout(()=>{let nim,list;
  if(sm==="nim"){if(!MHS[v]){$("#sppRes").innerHTML="";return toast("NIM tidak terdaftar","err")}nim=v;list=sppList(v)}
  else{const f=Object.keys(MHS).flatMap(sppList).find(x=>x.code===v);if(!f){$("#sppRes").innerHTML="";return toast("Kode tagihan tidak ditemukan","err")}nim=f.nim;list=[f]}
  renderSpp(nim,list)},800)}
function renderSpp(nim,list){
 $("#sppRes").innerHTML=`<div class="card"><h2>${esc(MHS[nim])} <small style="color:var(--mu);font-weight:400">· NIM ${nim}</small></h2><div style="overflow-x:auto"><table><thead><tr><th>No</th><th>Kode</th><th>Deskripsi</th><th>Jumlah</th><th>Status</th><th>Pilih</th></tr></thead><tbody>
 ${list.map(x=>{const p=S.paid[x.code]||x.status==="paid";return`<tr><td>${x.no}</td><td class="mono" style="font-size:11px">${x.code}</td><td>${esc(x.desc)}</td><td>${rp(x.amount)}</td><td><span class="badge ${p?"":"no"}">${p?"LUNAS":"BELUM LUNAS"}</span></td><td>${p?"–":`<input type="checkbox" data-c="${x.code}" aria-label="Pilih ${esc(x.desc)}">`}</td></tr>`}).join("")}</tbody></table></div>
 <div class="tot"><span>Total terpilih: <b id="sppTot">Rp0</b></span><button class="btn pri" id="sppPay" disabled>Bayar Cicilan Terpilih</button></div></div>`;
 const upd=()=>{const s=list.filter(x=>$(`[data-c="${x.code}"]`)?.checked);const t=s.reduce((a,x)=>a+x.amount,0);$("#sppTot").textContent=rp(t);$("#sppPay").disabled=!s.length;return s};
 $("#sppRes").onchange=upd;
 $("#sppPay").onclick=()=>{const s=upd();checkout({title:"Biaya Kuliah / SPP",type:"SPP",dest:"SPP-"+nim+"-"+String(s.length).padStart(2,"0"),name:MHS[nim],total:s.reduce((a,x)=>a+x.amount,0),
  items:s.map(x=>[x.desc,rp(x.amount)]),after:()=>s.forEach(x=>S.paid[x.code]=1)})}}

/* ============ C. PULSA & PAKET ============ */
const P={prov:0,type:"reg",nom:50000,pkg:0,phone:""};
const normHp=v=>v.replace(/[\s-]/g,"").replace(/^\+?62/,"0");
function onHp(){let v=normHp($("#hp").value);P.phone=v;const ok=/^08\d{8,11}$/.test(v);
 $("#hp").classList.toggle("bad",!!v&&!ok);$("#hpErr").textContent=v&&!ok?"Nomor harus diawali 08 dan 10–13 digit.":"";
 const i=PROV.findIndex(p=>p[0]===PREFIX[v.slice(0,4)]);if(i>=0){P.prov=i;rProv();}
 if(v.length>=4&&i<0&&ok)toast("Prefix tidak dikenal, pilih provider manual","info");rPrev()}
$("#hp").oninput=onHp;
function rProv(){$("#provs").innerHTML=PROV.map((p,i)=>`<button class="prov ${i===P.prov?"on":""}" data-p="${i}"><i style="background:${p[2]}">${p[1]}</i><span>${p[0]}<small class="mono">${p[3].slice(0,3).join(" ")}</small></span></button>`).join("");rPrev()}
$("#provs").onclick=e=>{const b=e.target.closest("[data-p]");if(b){P.prov=+b.dataset.p;rProv()}};
function rNom(){const d=P.type==="data";$("#nomT").textContent=d?"Pilih Paket Data":"Pilih Nominal Pulsa";$("#custom").style.display=!d&&P.nom==="custom"?"block":"none";
 $("#noms").innerHTML=d?PKG.map((k,i)=>`<button class="nom ${i===P.pkg?"on":""}" data-k="${i}">${k[0]}<br><small>${rp(k[1])}</small></button>`).join(""):NOMS.map(n=>`<button class="nom ${n===P.nom?"on":""}" data-n="${n}" ${n==="custom"?'style="border-style:dashed;color:var(--am)"':""}>${n==="custom"?"Custom…":rp(n)}</button>`).join("");rPrev()}
$("#noms").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.k)P.pkg=+b.dataset.k;else P.nom=b.dataset.n==="custom"?"custom":+b.dataset.n;rNom()};
$("#custom").oninput=rPrev;
$$("[data-pt]").forEach(b=>b.onclick=()=>{P.type=b.dataset.pt;$$("[data-pt]").forEach(x=>x.classList.toggle("on",x===b));rNom()});
function price(){if(P.type==="data")return PKG[P.pkg][1];return P.nom==="custom"?(+$("#custom").value||0):P.nom}
function rPrev(){const p=price();$("#prev").innerHTML=`<div><span>Nomor tujuan</span><b>${P.phone||"–"}</b></div><div><span>Provider</span><b>${PROV[P.prov][0]}</b></div><div><span>Jenis</span><b>${P.type==="data"?PKG[P.pkg][0]:"Pulsa Reguler"}</b></div><div><span>Nominal</span><b>${rp(p)}</b></div><div><span>Biaya layanan</span><b>${rp(FEE)}</b></div><div class="t" style="border-top:1px solid var(--line);margin-top:8px;padding-top:8px"><span>Total Bayar</span><b>${rp(p+FEE)}</b></div>`}
$("#pulsaBtn").onclick=()=>{const p=price();
 if(!/^08\d{8,11}$/.test(P.phone)){$("#hp").focus();return toast("Isi nomor HP yang valid dulu","err")}
 const real=PREFIX[P.phone.slice(0,4)];
 if(real&&real!==PROV[P.prov][0]){return toast(`Nomor ${P.phone} milik ${real}. Ganti provider atau nomornya.`,"err")}
 if(P.type==="reg"&&(p<5000||p>1000000)){return toast("Nominal custom minimal Rp5.000, maksimal Rp1.000.000","err")}
 checkout({title:"Isi "+(P.type==="data"?"Paket Data":"Pulsa"),type:"Pulsa",dest:P.phone,name:PROV[P.prov][0],total:p+FEE,
  items:[["Nomor tujuan",P.phone],["Provider",PROV[P.prov][0]],["Produk",P.type==="data"?PKG[P.pkg][0]:"Pulsa "+rp(p)],["Harga",rp(p)],["Biaya layanan",rp(FEE)]]})};

/* ============ CHECKOUT: 3 METODE PEMBAYARAN ============ */
let cur,tm,bank="BCA",vas={};
const BANKS={BCA:"39",BNI:"8808",Mandiri:"8900"};
const modal=$("#modal"),mb=$("#mb");
const open=()=>{modal.classList.add("on");setTimeout(()=>mb.querySelector("button")?.focus(),50)};
const close=()=>{clearInterval(tm);modal.classList.remove("on")};
document.addEventListener("keydown",e=>e.key==="Escape"&&close());
modal.onclick=e=>e.target===modal&&close();
const sumHTML=()=>`<div class="sum">${cur.items.map(i=>`<div class="r"><span>${esc(i[0])}</span><b>${esc(i[1])}</b></div>`).join("")}<div class="r tot"><span>Total Bayar</span><b>${rp(cur.total)}</b></div></div>`;
function checkout(o){cur=o;cur.ref=rnd(6);vas={};step1();open()}
function step1(){clearInterval(tm);
 mb.innerHTML=`<h2 id="mt">${esc(cur.title)}</h2>${sumHTML()}<h3>Pilih metode pembayaran</h3><div class="grid">${[["va","🏦","Virtual Account","Transfer BCA, BNI, atau Mandiri"],["qris","▦","QRIS","Scan QR, berlaku 5 menit"],["teller","🏪","Teller / Kasir","Bayar di loket atau minimarket"]].map(m=>`<button class="tile" data-m="${m[0]}"><span class="ico">${m[1]}</span><span><b>${m[2]}</b><small>${m[3]}</small></span></button>`).join("")}</div><button class="btn out full" data-a="close" style="margin-top:12px">Batal</button>`}
function step2(m){clearInterval(tm);cur.method=m;let h=`<h2 id="mt">${METH[m]}</h2>${sumHTML()}`;
 if(m==="va"){vas[bank]=vas[bank]||BANKS[bank]+rnd(12);
  h+=`<div class="tabs">${Object.keys(BANKS).map(b=>`<button class="${b===bank?"on":""}" data-bank="${b}">${b}</button>`).join("")}</div><small>Nomor Virtual Account ${bank}</small><div class="big-no mono">${vas[bank]}</div>
  <ol><li>Buka m-banking / ATM ${bank}.</li><li>Pilih Transfer → Virtual Account.</li><li>Masukkan nomor VA di atas.</li><li>Pastikan nominal ${rp(cur.total)}, lalu konfirmasi.</li><li>Kembali ke sini dan tekan "Bayar Sekarang".</li></ol>`;cur.detail="VA "+bank+" "+vas[bank]}
 if(m==="qris"){h+=`<div id="qr"></div><p style="text-align:center">Berlaku <b id="cd" class="mono" style="color:var(--am)">05:00</b></p><button class="btn out full" id="newqr" style="display:none">Buat QR Baru</button>`;cur.detail="QRIS BK-"+cur.ref}
 if(m==="teller"){cur.code="BK"+rnd(8);cur.detail="Kode "+cur.code;
  h+=`<small>Kode pembayaran</small><div class="big-no mono">${cur.code}</div><h3>Lokasi pembayaran (simulasi)</h3><ol><li>Indomaret – Jl. Sudirman No. 10</li><li>Alfamart – Jl. Thamrin No. 25</li><li>Kantor Pos – Jl. Gatot Subroto No. 3</li><li>Loket Pelayanan – Gedung BayarKita Lt. 1</li></ol>`}
 h+=`<div style="display:flex;gap:10px;margin-top:14px"><button class="btn out" data-a="back">Kembali</button><button class="btn pri" style="flex:1" data-a="pay" id="payNow">Bayar Sekarang</button></div>`;
 mb.innerHTML=h;if(m==="qris")startQr()}
function startQr(){let s=300;cur.exp=false;$("#qr").innerHTML="";
 if(window.QRCode)new QRCode($("#qr"),{text:`BAYARKITA|${cur.ref}|${cur.total}`,width:160,height:160});else $("#qr").textContent="[QR]";
 $("#newqr").style.display="none";
 tm=setInterval(()=>{s--;const c=$("#cd");if(!c)return clearInterval(tm);c.textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
  if(s<=0){clearInterval(tm);cur.exp=true;$("#qr").innerHTML='<b style="color:#c00">Kedaluwarsa</b>';$("#newqr").style.display="block"}},1000)}
mb.onclick=e=>{const t=e.target.closest("button");if(!t)return;
 if(t.dataset.m)step2(t.dataset.m);if(t.dataset.bank){bank=t.dataset.bank;step2("va")}
 if(t.id==="newqr")step2("qris");
 const a=t.dataset.a;if(a==="back")step1();if(a==="close")close();if(a==="pay")pay();
 if(a==="print")window.print();if(a==="done"){close();}};
function pay(){if(cur.method==="qris"&&cur.exp)return toast("QR kedaluwarsa, buat QR baru","err");
 if(cur.total>S.bal){return toast("Saldo tidak cukup. Tekan Top Up Simulasi di Beranda.","err")}
 clearInterval(tm);const b=$("#payNow");b.disabled=true;b.innerHTML='<span class="sp"></span>Memproses pembayaran...';
 setTimeout(()=>{const d=new Date();
  const t={id:"BK-"+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0")+rnd(3),title:cur.title,type:cur.type,dest:cur.dest,name:cur.name,total:cur.total,method:METH[cur.method],detail:cur.detail,items:cur.items,time:now(),status:"berhasil"};
  S.bal-=cur.total;S.tx.unshift(t);cur.after&&cur.after();save();showReceipt(t,true);toast("Pembayaran berhasil","")},1800)}
function showReceipt(t,fresh){cur=cur||{};
 mb.innerHTML=`<h2 id="mt" class="sr">Struk pembayaran</h2>${fresh?'<div class="ok">✔</div><h2 style="text-align:center;margin-bottom:10px">Pembayaran Berhasil</h2>':""}
 <div class="struk" id="struk"><h3>BayarKita</h3><p>Bukti Pembayaran · SIMULASI</p>
 <div class="r"><span>No. Transaksi</span><b>${t.id}</b></div><div class="r"><span>Waktu</span><b>${esc(t.time)}</b></div><div class="r"><span>Atas Nama</span><b>${esc(t.name)}</b></div>
 ${t.items.map(i=>`<div class="r"><span>${esc(i[0])}</span><b>${esc(i[1])}</b></div>`).join("")}
 <div class="r"><span>Metode</span><b>${t.method}</b></div><div class="r tot"><span>TOTAL</span><b>${rp(t.total)}</b></div><p style="margin-top:10px">Status: LUNAS · Dokumen simulasi, bukan bukti sah.</p></div>
 <div style="display:flex;gap:10px;margin-top:14px"><button class="btn pri" style="flex:1" data-a="print">🖨 Cetak Struk</button><button class="btn out" data-a="done">Tutup</button></div>`;open();
 // refresh tampilan SPP agar status Lunas langsung muncul
 if(fresh&&t.type==="SPP")checkSpp()}

/* ============ RIWAYAT ============ */
function renderHist(){const q=$("#fq").value.toLowerCase(),ft=$("#ft").value,fs=$("#fs").value;
 const l=S.tx.filter(t=>(!ft||t.type===ft)&&(!fs||t.status===fs)&&(!q||[t.title,t.dest,t.name,t.id].join(" ").toLowerCase().includes(q)));
 $("#stats").innerHTML=[["TOTAL TRANSAKSI",S.tx.length],["BERHASIL",S.tx.length],["TOTAL DIBAYAR",rp(S.tx.reduce((a,t)=>a+t.total,0))]].map(s=>`<div class="card" style="text-align:center"><small style="color:var(--mu);font-weight:700">${s[0]}</small><div style="font-size:26px;font-weight:800">${s[1]}</div></div>`).join("");
 $("#fcount").textContent=`Menampilkan ${l.length} dari ${S.tx.length} transaksi.`;
 $("#hlist").innerHTML=l.map(t=>`<details class="card" style="padding:14px"><summary class="rec" style="border:0;padding:0"><span><b>${esc(t.title)}</b> <span class="badge">${esc(t.type)}</span><small style="color:var(--mu);font-weight:400">${esc(t.dest)} · a.n. ${esc(t.name)}<br>${esc(t.time)} · ${t.id}</small></span><span class="amt">−${rp(t.total)}<br><span class="badge">BERHASIL</span></span></summary>
  <p>Metode: ${t.method} (${esc(t.detail||"")})</p><button class="btn out" data-r="${t.id}" style="margin-top:8px">🖨 Lihat / Cetak Struk</button></details>`).join("")||'<div class="card sub">Belum ada transaksi yang cocok.</div>'}
["fq","ft","fs"].forEach(i=>$("#"+i).addEventListener("input",renderHist));
$("#hlist").onclick=e=>{const b=e.target.closest("[data-r]");if(b)showReceipt(S.tx.find(t=>t.id===b.dataset.r),false)};
$("#clear").onclick=()=>{if(confirm("Hapus semua riwayat transaksi?")){S.tx=[];S.paid={};save();toast("Riwayat dihapus","info")}};

/* ============ INIT ============ */
selType("pln");setSm("nim");rProv();rNom();go("home");
