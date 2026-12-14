// Switch Navigation Tab
function switchTab(tabName) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const targetPage = document.getElementById('page-' + tabName);
  if (targetPage) targetPage.classList.add('active');
  const nl = document.getElementById('nav-' + tabName);
  if (nl) nl.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  checkScroll();
}

// Filter Portofolio
document.querySelectorAll('.chip').forEach(function(c) {
  c.addEventListener('click', function() {
    document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    var cat = c.dataset.cat;
    document.querySelectorAll('.book-item').forEach(function(b) {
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
  if (downloadBtn) downloadBtn.setAttribute('href', filePath);
  var myModal = new bootstrap.Modal(document.getElementById('portfolioModal'));
  myModal.show();
}

// Modal Pemesanan Paket Handler
function orderPaket(namaPaket, harga) {
  document.getElementById('orderPaketName').innerText = namaPaket;
  document.getElementById('orderPaketPrice').innerText = "Rp " + harga;
  var textTemplate = "Halo TruVal, saya berminat memesan " + namaPaket + " (Rp " + harga + ").";
  var waUrl = "https://wa.me/6285600030264?text=" + encodeURIComponent(textTemplate);
  const confirmBtn = document.getElementById('btnConfirmWa');
  if (confirmBtn) confirmBtn.setAttribute('href', waUrl);
  var orderMdl = new bootstrap.Modal(document.getElementById('orderModal'));
  orderMdl.show();
}

// Interaksi Pill Highlight Hero
const pill = document.getElementById('interactivePill');
if (pill) {
  const states = [
    '<i class="bi bi-patch-check-fill me-2"></i>Valid',
    '<i class="bi bi-shield-lock-fill me-2"></i>Akurat',
    '<i class="bi bi-check-circle-fill me-2"></i>Terpercaya'
  ];
  let stateIdx = 0;
  pill.addEventListener('click', function() {
    stateIdx = (stateIdx + 1) % states.length;
    pill.innerHTML = states[stateIdx];
  });
}

// Scroll Animation Observer
function checkScroll() {
  const elements = document.querySelectorAll('.scroll-animate');
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= windowHeight * 0.95) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
document.addEventListener('DOMContentLoaded', checkScroll);
setTimeout(checkScroll, 150);