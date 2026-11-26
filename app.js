const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const pages=["home","balance","deposit","order","history","referral","profile","help","admin"];
let selectedAmount=0;
const countries=[["Indonesia",4000,111],["Philip",4000,121],["Malasiya",4500,233],["Singapore",5000,100],["Korea",5000,50],["Jepang",3500,50],["Nagaria",2500,35],["Kamboja",5000,100],["Irak",5000,205],["Cambodia",6000,100],["Colombia",7000,150],["Bangladesh",7500,55],["Hongkong",7000,44],["Jerman",8000,55]];
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function money(n){return "Rp"+Number(n).toLocaleString("id-ID")}
function go(page){if(!pages.includes(page))return;$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));$$("[data-page]").forEach(b=>b.classList.toggle("selected",b.dataset.page===page));closeDrawer();window.scrollTo({top:0,behavior:"smooth"});}
function closeDrawer(){$("#drawer").classList.remove("open");$("#scrim").classList.remove("show")}
document.addEventListener("click",e=>{const p=e.target.closest("[data-page]");if(p)go(p.dataset.page);const s=e.target.closest("[data-service]");if(s){$("#serviceSelect").value=s.dataset.service;go("order");}});
$("#menuToggle").onclick=()=>{$("#drawer").classList.add("open");$("#scrim").classList.add("show")};$("#closeDrawer").onclick=closeDrawer;$("#scrim").onclick=closeDrawer;
const amountList=[10450,20550,30760,40120,50991,60100];
$("#amountChoices").innerHTML=amountList.map(n=>`<button class="amount-choice" data-amount="${n}">${money(n)}</button>`).join("");
$$("[data-amount]").forEach(b=>b.onclick=()=>{selectedAmount=+b.dataset.amount;$$("[data-amount]").forEach(x=>x.classList.toggle("chosen",x===b));});
$("#countrySelect").innerHTML=countries.map((c,i)=>`<option value="${i}">${c[0]} • ${money(c[1])} • stok awal ${c[2]}</option>`).join("");
function updatePrice(){const c=countries[+$("#countrySelect").value];$("#selectedPrice").textContent=money(c[1]);}
$("#countrySelect").onchange=updatePrice;updatePrice();
$("#submitDeposit").onclick=()=>{if(!selectedAmount)return toast("Pilih nominal deposit terlebih dahulu.");if(!$("#proofFile").files.length)return toast("Unggah bukti pembayaran terlebih dahulu.");toast("Demo: permintaan belum dikirim. Hubungkan Supabase dan verifikasi pembayaran.");};
$("#buyButton").onclick=()=>toast("Pembelian belum aktif: hubungkan saldo, stok, dan API penyedia di backend.");
$("#checkOtpButton").onclick=()=>toast("Pengecekan OTP memerlukan ID order dan API penyedia resmi.");
$("#saveProfile").onclick=()=>toast("Profil belum disimpan. Aktifkan autentikasi dan backend terlebih dahulu.");
$("#copyReferral").onclick=()=>{const v=$("#referralLink").value;navigator.clipboard?.writeText(v).then(()=>toast("Tautan disalin")).catch(()=>toast("Login dan buat link referral terlebih dahulu."));};
$("#sendChat").onclick=()=>{const v=$("#chatInput").value.trim();if(!v)return;$("#chatLog").textContent="Anda: "+v+"\\n\\nAsisten AI belum dikonfigurasi. Tambahkan API AI melalui Netlify Functions.";$("#chatInput").value="";};
$("#adminButton").onclick=()=>toast("Akses admin harus diverifikasi oleh backend.");
$("#adminStatus").onclick=()=>toast("Belum ada konfigurasi Supabase admin.");
if(navigator.connection?.effectiveType){const t=navigator.connection.effectiveType;const el=$(".network");if(t==="2g"||t==="slow-2g"){el.className="network weak";$("#networkText").textContent="Lemah"}else if(t==="3g"){el.className="network medium";$("#networkText").textContent="Sedang"}else{$("#networkText").textContent="Kuat"}}else{$("#networkText").textContent="Tidak diketahui";$("#networkDot").style.background="#ffd34d"}
/* Intentionally no fake balance, payment, OTP, or admin authorization. Connect a verified backend before production use. */
