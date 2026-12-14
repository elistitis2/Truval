// DATA ARTIKEL DI BERANDA
const articlesData = [
  {
    title: "Kenapa Neraca Laporan Keuangan Sering 'Unbalanced'?",
    category: "Tips Audit",
    content: "Ketidakseimbangan neraca (selisih antara Aset vs Kewajiban + Ekuitas) umumnya dipicu oleh:\n\n1. Pencatatan transaksi yang tidak konsisten pada posisi debet dan kredit.\n2. Penyesuaian nilai persediaan atau akun buku besar yang belum diperbarui.\n3. Keterkaitan formula antara laporan laba rugi, perubahan ekuitas, dan posisi keuangan akhir.\n\nPenelusuran bertahap pada jurnal dan buku besar membantu mengidentifikasi sumber selisih agar neraca kembali seimbang."
  },
  {
    title: "Menyusun CaLK & Tabel Laporan yang Rapi",
    category: "Studi Akademik",
    content: "Laporan yang rapi memudahkan pembaca maupun penelaah memverifikasi setiap pos angka tanpa kebingungan.\n\nHal penting yang perlu dijaga:\n- Format satuan angka, tanda pemisah desimal, dan perataan kolom yang konsisten.\n- Penjelasan kebijakan dan rincian pos pada Catatan atas Laporan Keuangan (CaLK).\n- Kesesuaian angka ringkasan dengan lampiran atau tabel pendukung."
  },
  {
    title: "Rekonsiliasi HPP, Persediaan & Arus Kas Usaha",
    category: "UMKM & Kas",
    content: "Perhitungan HPP dan arus kas yang tepat membantu usaha melihat kondisi keuangan secara lebih objektif.\n\nDengan melakukan rekonsiliasi secara berkala, selisih antara catatan kas, stok barang, serta beban operasional dapat lebih cepat terdeteksi dan dirapikan."
  }
];

function openArticleReader(index) {
  const art = articlesData[index];
  if (!art) return;
  document.getElementById('readerCategory').innerText = art.category;
  document.getElementById('readerTitle').innerText = art.title;
  document.getElementById('readerContent').innerText = art.content;
  document.getElementById('articleListGrid').style.display = 'none';
  document.getElementById('articleReaderView').classList.add('active');
  const section = document.getElementById('artikel-section');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeArticleReader() {
  const view = document.getElementById('articleReaderView');
  const grid = document.getElementById('articleListGrid');
  if (view) view.classList.remove('active');
  if (grid) grid.style.display = 'flex';
}

// Filter Portofolio
document.querySelectorAll('.chip').forEach(function(c){
  c.addEventListener('click', function(){
    document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    var cat = c.dataset.cat;
    document.querySelectorAll('.book-item').forEach(function(b){
      b.style.display = (cat === 'all' || b.dataset.cat === cat) ? '' : 'none';
    });
    checkScroll();
  });
});

// Modal Portofolio Handler
function openPortfolioModal(id, client, subtitle, desc, filePath) {
  document.getElementById('modalProjId').innerText = "Detail Studi Kasus " + id + " - " + client;
  document.getElementById('modalProjTitle').innerText = subtitle;
  document.getElementById('modalProjDesc').innerText = desc;
  
  const downloadBtn = document.getElementById('btnDownloadPorto');
  const targetFile = filePath || ('porto/' + id.replace('#', '') + '.xlsx');
  downloadBtn.setAttribute('href', targetFile);
  var myModal = new bootstrap.Modal(document.getElementById('portfolioModal'));
  myModal.show();
}

// Modal Pemesanan Paket Handler
function orderPaket(namaPaket, harga) {
  document.getElementById('orderPaketName').innerText = namaPaket;
  document.getElementById('orderPaketPrice').innerText = "Rp " + harga;
  
  var textTemplate = "Halo TruVal, saya berminat memesan " + namaPaket + " (Rp " + harga + ").\n\nNama: \nJenis Laporan: \nTarget Deadline: \nCatatan Tambahan: ";
  var waUrl = "https://wa.me/6285600030264?text=" + encodeURIComponent(textTemplate);
  
  document.getElementById('btnConfirmWa').setAttribute('href', waUrl);
  var orderMdl = new bootstrap.Modal(document.getElementById('orderModal'));
  orderMdl.show();
}

// Zoom Image Chat
function zoomChatImg(imgUrl, title) {
  document.getElementById('zoomChatImgSrc').setAttribute('src', imgUrl);
  document.getElementById('zoomChatTitle').innerText = title;
  var zoomModal = new bootstrap.Modal(document.getElementById('zoomChatModal'));
  zoomModal.show();
}

// Interaksi Pill Highlight Hero
const pill = document.getElementById('interactivePill');
if(pill) {
  const states = [
    '<i class="bi bi-patch-check-fill me-2"></i>Valid',
    '<i class="bi bi-shield-lock-fill me-2"></i>Akurat',
    '<i class="bi bi-check-circle-fill me-2"></i>Terpercaya'
  ];
  let stateIdx = 0;
  pill.addEventListener('click', function(){
    stateIdx = (stateIdx + 1) % states.length;
    pill.innerHTML = states[stateIdx];
  });
}

// 3D Parallax Tilt Effect pada Buku Portofolio
document.querySelectorAll('.book-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (centerY - y) / 15;
    const rotateY = (x - centerX) / 15;
    
    const book = card.querySelector('.book');
    if(book) {
      book.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    }
  });
  card.addEventListener('mouseleave', () => {
    const book = card.querySelector('.book');
    if(book) {
      book.style.transform = `rotateX(0deg) rotateY(-12deg) scale(1)`;
    }
  });
});

// Scroll Animation Observer
function checkScroll() {
  const elements = document.querySelectorAll('.scroll-animate');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top <= windowHeight * 0.95) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
document.addEventListener('DOMContentLoaded', checkScroll);
setTimeout(checkScroll, 200);