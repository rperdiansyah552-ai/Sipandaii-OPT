(() => {
const cfg = window.SIPANDAI_CONFIG || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const storeKey = "sipandai_observations_v1";
let selectedFile = null, model = null, modelLabels = [];
const toast = msg => { const el=$("#toast"); el.textContent=msg; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2600); };
function loadRecords(){try{return JSON.parse(localStorage.getItem(storeKey)||"[]")}catch{return []}}
function saveRecords(rows){localStorage.setItem(storeKey,JSON.stringify(rows));renderRecords()}
function renderRecords(){
 const rows=loadRecords(); $("#obsCount").textContent=rows.length;
 const body=$("#historyBody"); body.innerHTML="";
 if(!rows.length){body.innerHTML='<tr><td colspan="6" class="table-empty">Belum ada data. Tambahkan pengamatan pertama.</td></tr>'}
 rows.slice().reverse().forEach((r,i)=>{const tr=document.createElement("tr");[r.date,r.commodity,r.location,r.pest,r.severity].forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.appendChild(td)});const td=document.createElement("td");const b=document.createElement("button");b.className="delete-row";b.textContent="Hapus";b.onclick=()=>{const all=loadRecords();all.splice(all.length-1-i,1);saveRecords(all);toast("Catatan dihapus.")};td.appendChild(b);tr.appendChild(td);body.appendChild(tr)});
 const recent=$("#recentList"); if(!rows.length){recent.className="empty-state";recent.innerHTML='<span>🌾</span><b>Belum ada catatan pengamatan</b><small>Tambahkan observasi untuk mulai membangun riwayat kebun.</small>'}
 else{recent.className="recent-list";recent.innerHTML="";rows.slice(-3).reverse().forEach(r=>{const d=document.createElement("div");d.className="recent-item";d.innerHTML='<span class="recent-leaf">🌿</span><div><b></b><small></small></div><em></em>';d.querySelector("b").textContent=r.pest;d.querySelector("small").textContent=r.commodity+" · "+r.location+" · "+r.date;d.querySelector("em").textContent=r.severity;recent.appendChild(d)})}
}
$("#observationForm").addEventListener("submit",e=>{e.preventDefault();const row={commodity:$("#commodity").value,location:$("#location").value.trim(),date:$("#obsDate").value,pest:$("#pestName").value.trim(),severity:$("#severity").value,notes:$("#notes").value.trim()};const all=loadRecords();all.push(row);saveRecords(all);e.target.reset();$("#obsDate").value=new Date().toISOString().slice(0,10);toast("Pengamatan berhasil disimpan di perangkat ini.");});
$("#obsDate").value=new Date().toISOString().slice(0,10);
$("#exportCsv").onclick=()=>{const rows=loadRecords();if(!rows.length){toast("Belum ada catatan untuk diekspor.");return}const esc=v=>'"'+String(v??"").replaceAll('"','""')+'"';const csv=[["Tanggal","Komoditas","Lokasi","Temuan","Tingkat","Catatan"],...rows.map(r=>[r.date,r.commodity,r.location,r.pest,r.severity,r.notes])].map(r=>r.map(esc).join(",")).join("\r\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}));a.download="riwayat-sipandai-opt.csv";a.click();URL.revokeObjectURL(a.href)};
renderRecords();

const nav=$("#mainNav");$("#mobileMenu").onclick=()=>nav.classList.toggle("open");
$$(".navlink").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const sections=$$(".section[id]");const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){$$(".navlink").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-30% 0px -60% 0px"});sections.forEach(s=>observer.observe(s));

const input=$("#imageInput"), preview=$("#imagePreview"), run=$("#runDetection"), drop=$("#dropZone");
function selectImage(file){if(!file||!file.type.startsWith("image/")){toast("Pilih berkas gambar yang valid.");return}selectedFile=file;preview.src=URL.createObjectURL(file);preview.hidden=false;run.disabled=false;$("#detectionResult").innerHTML='<span>✓</span><b>Foto siap diperiksa</b><small>Tekan tombol analisis setelah model AI aktif.</small>'}
input.addEventListener("change",e=>selectImage(e.target.files[0]));
["dragenter","dragover"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add("dragover")}));
["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove("dragover")}));
drop.addEventListener("drop",e=>selectImage(e.dataTransfer.files[0]));

async function initModel(){
 if(!cfg.imageModelUrl){$("#aiStatusTitle").textContent="Model AI belum dikonfigurasi";return}
 const tm=cfg.imageModelUrl.replace(/\/?$/,"/")+"model.json";
 try{
  await loadTfScripts();
  model=await window.tmImage.load(tm,cfg.imageModelUrl.replace(/\/?$/,"/")+"metadata.json");
  modelLabels=model.getClassLabels();
  $("#aiStatusTitle").textContent="Model AI berhasil dimuat";
  $("#aiStatusText").textContent="Model terhubung. Unggah foto objek OPT untuk memperoleh prediksi model.";
  $("#aiBadge").textContent="MODEL AKTIF";$("#aiBadge").style.background="#e8f2e4";$("#aiBadge").style.color="#477b3e";
 }catch(err){$("#aiStatusTitle").textContent="Model AI gagal dimuat";$("#aiStatusText").textContent="Periksa URL model, metadata, koneksi internet, dan konfigurasi hosting.";$("#aiBadge").textContent="GAGAL MEMUAT"}
}
function loadTfScripts(){return new Promise((resolve,reject)=>{if(window.tmImage)return resolve();const add=(src)=>new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});add("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest/dist/tf.min.js").then(()=>add("https://cdn.jsdelivr.net/npm/@teachablemachine/image@latest/dist/teachablemachine-image.min.js")).then(resolve).catch(reject)})}
run.onclick=async()=>{if(!selectedFile){toast("Pilih foto terlebih dahulu.");return}if(!model){toast("Model AI belum dikonfigurasi. Lihat README.");return}run.disabled=true;run.textContent="Menganalisis foto...";try{const img=new Image();img.src=preview.src;await img.decode();const predictions=await model.predict(img);predictions.sort((a,b)=>b.probability-a.probability);const top=predictions[0];const pct=(top.probability*100).toFixed(1);$("#detectionResult").innerHTML="";const title=document.createElement("b");title.textContent=top.className;title.className="prediction-title";const confidence=document.createElement("strong");confidence.textContent=pct+"%";confidence.className="confidence";const desc=document.createElement("small");desc.textContent="Tingkat keyakinan model (confidence), bukan kepastian diagnosis. Verifikasi identitas OPT di lapangan.";$("#detectionResult").append(title,confidence,desc);const list=document.createElement("div");list.className="prediction-list";predictions.slice(0,4).forEach(p=>{const row=document.createElement("div");row.className="prediction-row";const name=document.createElement("span");name.textContent=p.className;const bar=document.createElement("i");bar.style.width=(p.probability*100)+"%";const val=document.createElement("b");val.textContent=(p.probability*100).toFixed(1)+"%";row.append(name,bar,val);list.appendChild(row)});$("#detectionResult").append(list)}catch(e){toast("Analisis gagal. Periksa model dan format foto.");console.error(e)}finally{run.disabled=false;run.textContent="Analisis foto dengan AI ↗"}};
initModel();

async function getSensorData(){if(!cfg.sensorApiUrl)return;try{const res=await fetch(cfg.sensorApiUrl,{cache:"no-store"});if(!res.ok)throw new Error("HTTP "+res.status);const d=await res.json();const fields=[["tempValue",d.temperature,"°C"],["humidValue",d.humidity,"%"],["soilValue",d.soil_moisture,"%"]];fields.forEach(([id,val,unit])=>{if(val!==undefined&&val!==null)$("#"+id).textContent=Number(val).toFixed(1).replace(/\.0$/,"")});$("#connectionTitle").textContent="Perangkat sensor terhubung";$("#connectionText").textContent="Data diterima dari endpoint perangkat. Waktu pembaruan: "+(d.updated_at||"terbaru");$("#connectionBadge").textContent="DATA TERHUBUNG";$("#connectionBadge").style.background="#e6f2e4";$("#connectionBadge").style.color="#477b3e"}catch(e){$("#connectionTitle").textContent="Gagal mengambil data sensor";$("#connectionText").textContent="Periksa endpoint API dan koneksi perangkat. Dashboard tidak menampilkan angka simulasi.";}}
if(cfg.sensorApiUrl){getSensorData();setInterval(getSensorData,Math.max(10000,Number(cfg.sensorRefreshMs)||30000))}
})();