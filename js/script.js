// Filter Portofolio
document.querySelectorAll('.chip').forEach(function(c){
  c.addEventListener('click', function(){
    document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    var cat = c.dataset.cat;
    document.querySelectorAll('.book-item').forEach(function(b){
      b.style.display = (cat === 'all' || b.dataset.cat === cat) ? '' : 'none';
    });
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
    if (rect.top <= windowHeight * 0.85) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
setTimeout(checkScroll, 200);
