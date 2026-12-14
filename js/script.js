// DATA ARTIKEL KORAN DIGITAL
const articlesData = [
{
title: "Kenapa Neraca Laporan Keuangan Sering 'Unbalanced'?",
category: "Tips Audit & Keuangan",
content: "Ketidakseimbangan neraca (selisih antara Aset vs Kewajiban + Ekuitas) paling
sering disebabkan oleh tiga hal:\n\n1. Transaksi kas yang dicatat ganda atau salah penempatan
posisi debet/kredit.\n2. Penyesuaian nilai persediaan barang dagangan yang tidak ter-update di
buku besar secara berkala.\n3. Formula Laba Ditahan pada neraca akhir yang tidak terhubung
otomatis dengan Laporan Laba Rugi.\n\nTim TruVal biasa menelusuri kembali jurnal
penyesuaian (adjusting entries) dari klien untuk mengembalikan saldo neraca hingga balance
100% tanpa mengubah substansi transaksi aslinya."
},
{
title: "Cara Menyusun CaLK (Catatan atas Laporan Keuangan) Siap Sidang",
category: "Studi Akademik",
content: "Bagi mahasiswa tingkat akhir, Catatan atas Laporan Keuangan (CaLK) sering
menjadi sumber revisi utama dari dosen pembimbing.\n\nCaLK yang baik wajib memuat:\n-
Gambaran Umum Perusahaan atau Objek Penelitian.\n- Rincian Kebijakan Akuntansi yang
digunakan.\n- Penjelasan Rinci atas setiap angka pada Pos-pos Neraca dan Laba
Rugi.\n\nPenataan penomoran akun dan estetika layout tabel harus disesuaikan secara
konsisten dengan standar ikhtisar akademik institusi Anda."
},
{
title: "Pentingnya Rekonsiliasi HPP untuk Menentukan Margin Untung",
category: "UMKM & Retail",
content: "Banyak pemilik UMKM merasa penjualan produknya ramai setiap hari, tetapi
saldo kas di akhir bulan selalu kosong. Masalah utamanya terletak pada perhitungan Harga
Pokok Penjualan (HPP) yang belum memperhitungkan biaya bahan baku terbuang, ongkos
operasional tersembunyi, dan alokasi tenaga kerja.\n\nRekonsiliasi HPP yang akurat membantu
Anda menetapkan harga jual yang benar-benar menghasilkan profit bersih nyata."
}
];
function openArticleReader(index) {
const art = articles Data[index];
document.getElementById('readerCategory').innerText = art.category;
}
document.getElementById('readerTitle').innerText = art.title;
document.getElementById('readerContent').innerText = art.content;
document.getElementById('articleListGrid').style.display = 'none';
document.getElementById('articleReaderView').classList.add('active');
window.scrollTo({top: 250, behavior: 'smooth'});
function closeArticleReader() {
}
document.getElementById('articleReaderView').classList.remove('active');
document.getElementById('articleListGrid').style.display = 'flex';
// Switch Navigation Tab
function switchTab(tabName) {
}
document.querySelectorAll('.page-section').forEach(s=>s.classList.remove('active'));
document.querySelectorAll('.nav-link').forEach(l=>l.classList.remove('active'));
document.getElementById('page-'+tabName).classList.add('active');
const nl=document.getElementById('nav-'+tabName);if(nl)nl.classList.add('active');
window.scrollTo({top:0,behavior:'smooth'});
closeArticleReader();
// Filter Portofolio
document.querySelectorAll('.chip').forEach(function(c){
c.addEventListener('click', function(){
document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
c.classList.add('active');
var cat = c.dataset.cat;
document.querySelectorAll('.book-item').forEach(function(b) {
b.style.display = (cat === 'all' || b.dataset.cat === cat)?": 'none';
});
});
});
// Modal Portofolio Handler
function openPortfolioModal(id, client, subtitle, desc, filePath) {
document.getElementById('modalProjId').innerText = "Detail Studi Kasus " + id + " - " +
client;
document.getElementById('modalProjTitle').innerText = subtitle;
document.getElementById('modalProjDesc').innerText = desc;
const downloadBtn = document.getElementById('btnDownloadPorto');
downloadBtn.setAttribute('href', filePath);
var myModal = new bootstrap.Modal(document.getElementById('portfolioModal'));
}
myModal.show();
// Modal Pemesanan Paket Handler
function orderPaket(namaPaket, harga) {
document.getElementById('orderPaketName').innerText = namaPaket;
document.getElementById('orderPaketPrice').innerText = "Rp " + harga;
var textTemplate = "Halo TruVal, saya berminat memesan " + namaPaket + " (Rp " + harga +
").";
}
var waUrl = "https://wa.me/6285600030264?text=" + encodeURIComponent(textTemplate);
document.getElementById('btnConfirm Wa').setAttribute('href', waUrl);
var orderMdl = new bootstrap.Modal(document.getElementById('orderModal'));
orderMdl.show();
// Interaksi Pill Highlight Hero
const pill = document.getElementById('interactivePill');
if(pill) {
const states $=[$
];
'<i class="bi bi-patch-check-fill
'<i class="bi bi-shield-lock-fill
'<i class="bi bi-check-circle-fill
let stateIdx $=0$;
me-2"></i>Valid',
me-2"></i>
Akurat',
me-2"></i>Terpercaya'
pill.addEventListener('click', function() {
stateIdx = (stateIdx + 1) % states.length;
pill.innerHTML = states[stateIdx];
});
}