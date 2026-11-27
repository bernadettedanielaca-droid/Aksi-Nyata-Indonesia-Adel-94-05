// main.js - Website SDGs 13 (Adel IX 4 / 05)

// ===== menu di HP =====
var navbar = document.getElementById("navbar");
var tombolMenu = document.getElementById("tombolMenu");

function tutupMenu() {
  navbar.classList.remove("buka");
  tombolMenu.textContent = "☰ Menu";
}

tombolMenu.onclick = function (e) {
  e.stopPropagation();
  var terbuka = navbar.classList.toggle("buka");
  if (terbuka) {
    tombolMenu.textContent = "✕ Tutup";
  } else {
    tombolMenu.textContent = "☰ Menu";
  }
};

// klik di luar navbar = menu menutup
document.onclick = function (e) {
  if (!navbar.contains(e.target)) {
    tutupMenu();
  }
};


// ===== dropdown di tablet (layar sentuh) =====
var menuUtama = document.querySelectorAll(".grup > a");

menuUtama.forEach(function (link) {
  link.onclick = function (e) {
    var grup = link.parentNode;
    var sentuh = window.matchMedia("(hover: none) and (min-width: 769px)").matches;
    if (sentuh && !grup.classList.contains("buka")) {
      e.preventDefault();
      grup.classList.add("buka");
    }
  };
});


// ===== 17 kartu SDGs (bisa dibalik) =====
// datanya ada di sdgs-data.js
var tempatKartu = document.getElementById("kartuSDGs");

if (tempatKartu && window.SDGS) {
  var html = "";

  for (var i = 0; i < SDGS.length; i++) {
    var s = SDGS[i];
    var nomor = s.n;
    if (nomor < 10) {
      nomor = "0" + nomor;
    }

    var kelas = "sdg-item";
    if (s.n === 13) {
      kelas = "sdg-item fokus";
    }

    html += '<div class="' + kelas + '">';
    html += '<div class="kartu-balik" tabindex="0">';
    html += '<div class="dalam">';
    html += '<div class="depan"><img src="assets/sdgs/s' + nomor + '.jpg" alt="SDG ' + s.n + ': ' + s.t + '"></div>';
    html += '<div class="belakang"><img src="assets/sdgs/c' + nomor + '.jpg" alt=""><span>' + s.e + '</span></div>';
    html += '</div>';
    html += '</div>';
    html += '<h3>SDG ' + s.n + ' – ' + s.t + '</h3>';
    html += '<p>' + s.d + '</p>';
    html += '</div>';
  }

  tempatKartu.innerHTML = html;

  // klik / ketuk kartu = balik
  tempatKartu.onclick = function (e) {
    var kartu = e.target.closest(".kartu-balik");
    if (kartu) {
      kartu.classList.toggle("balik");
    }
  };
}


// ===== tombol kembali ke atas =====
var tombolAtas = document.getElementById("tombolAtas");

// tombol muncul kalau halaman sudah di-scroll
function cekScroll() {
  if (window.scrollY > 300) {
    tombolAtas.classList.add("tampil");
  } else {
    tombolAtas.classList.remove("tampil");
  }
}

window.addEventListener("scroll", cekScroll);
cekScroll();

// waktu diklik: keluar 16 gelembung lalu halaman naik ke atas
tombolAtas.onclick = function () {
  var posisi = tombolAtas.getBoundingClientRect();
  var tengahX = posisi.left + posisi.width / 2;
  var tengahY = posisi.top + posisi.height / 2;

  tombolAtas.classList.remove("pop");
  void tombolAtas.offsetWidth;
  tombolAtas.classList.add("pop");

  for (var i = 0; i < 16; i++) {
    var gel = document.createElement("span");
    var ukuran = 10 + Math.random() * 28;

    gel.className = "gelembung";
    gel.style.width = ukuran + "px";
    gel.style.height = ukuran + "px";
    gel.style.left = (tengahX - ukuran / 2 + (Math.random() * 50 - 25)) + "px";
    gel.style.top = (tengahY - ukuran / 2 + (Math.random() * 30 - 15)) + "px";
    gel.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    gel.style.setProperty("--d", (0.8 + Math.random() * 0.8) + "s");
    gel.style.animationDelay = (Math.random() * 0.15) + "s";

    // gelembung dihapus setelah animasinya selesai
    gel.addEventListener("animationend", function () {
      this.remove();
    });

    document.body.appendChild(gel);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};


// ===== video YouTube =====
// tempel link biasa di data-yt, nanti diubah jadi video
var tempatVideo = document.querySelectorAll(".video[data-yt]");

tempatVideo.forEach(function (el) {
  var link = el.dataset.yt;
  var cari = link.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);

  if (!cari) {
    return;
  }

  var id = cari[1];
  el.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="Video YouTube" loading="lazy" allowfullscreen></iframe>';
  el.insertAdjacentHTML("afterend", '<p class="ket-video">Video tidak tampil? <a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">Buka di YouTube ↗</a></p>');
});
