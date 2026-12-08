const WORKSHOPS = [
  {
    id: "FG-101",
    title: "Dasar UI Design & Prototyping Komponen di Figma",
    category: "UI Design",
    speaker: "Nadia Omara, Senior Product Designer",
    date: "Sabtu, 19 Des 2026 • 09.30 WIB",
    location: "Lab Komputer C, Kampus Serang",
    quota: 25,
    price: 150000,
    description: "Praktik menyusun grid layar, Auto Layout, komponen tombol/kartu dengan Variants, hingga merangkai prototipe interaktif siap uji.",
    syllabus: [
      "Fondasi Frame, 8pt Grid System & hierarki tipografi layar",
      "Auto Layout responsif pada tombol, kartu produk & navbar",
      "Membuat Main Component & Variants (default, hover, disabled)",
      "Menghubungkan alur layar & simulasi overlay interaktif"
    ]
  },
  {
    id: "FG-102",
    title: "Membangun Design System & Token Warna",
    category: "Design System",
    speaker: "Nayra Kartika Putri, Design System Lead",
    date: "Minggu, 20 Des 2026 • 13.00 WIB",
    location: "Lab Komputer C & Zoom Live",
    quota: 20,
    price: 175000,
    description: "Menata variabel warna, skala tipografi, ikonografi, dan dokumentasi komponen agar konsisten dipakai tim desainer maupun developer.",
    syllabus: [
      "Struktur Figma Variables untuk warna primer, netral & status",
      "Skala ukuran teks (Type Scale) dan spacing konsisten",
      "Menyusun library komponen lintas halaman proyek",
      "Dokumentasi aturan pakai untuk developer di Dev Mode"
    ]
  },
  {
    id: "FG-103",
    title: "Micro-Interaction & Smart Animate di Figma",
    category: "Prototyping",
    speaker: "Intan Wulandari, UI Motion Designer",
    date: "Sabtu, 26 Des 2026 • 10.00 WIB",
    location: "Studio Multimedia Serang",
    quota: 20,
    price: 165000,
    description: "Membuat transisi halaman yang halus, animasi kartu geser, bottom sheet, dan interaksi komponen berbasis kondisi.",
    syllabus: [
      "Prinsip kurva easing & durasi transisi antarmuka",
      "Membuat toggle switch, tab aktif & carousel interaktif",
      "Simulasi modal pop-up, drawer & scroll horizontal",
      "Uji coba prototipe langsung di perangkat mobile"
    ]
  },
  {
    id: "FG-104",
    title: "Usability Testing & Handoff ke Developer",
    category: "UI Design",
    speaker: "Basmalah, UX Researcher",
    date: "Minggu, 27 Des 2026 • 13.30 WIB",
    location: "Aula Gedung C & Zoom Live",
    quota: 30,
    price: 140000,
    description: "Menguji prototipe Figma ke pengguna sungguhan, mencatat temuan perbaikan, serta menyiapkan spesifikasi desain siap coding.",
    syllabus: [
      "Menyusun skenario tugas pengujian untuk responden",
      "Mengamati titik bingung pengguna saat mencoba prototipe",
      "Iterasi perbaikan tata letak berdasarkan temuan uji",
      "Ekspor aset SVG/PNG & inspeksi CSS di Figma Dev Mode"
    ]
  }
];

const STORAGE_KEY = "ruangkarya_figma_tiket_v1";

function formatIDR(nominal) {
  return "Rp " + Number(nominal).toLocaleString("id-ID");
}

function renderCatalog() {
  const target = document.getElementById("workshop-list");
  if (!target) return;

  target.innerHTML = "";
  WORKSHOPS.forEach((item) => {
    const article = document.createElement("article");
    article.className = "course-card";
    article.innerHTML = `
      <div>
        <span class="tag-pill">${item.category}</span>
        <h3>${item.title}</h3>
        <p class="course-meta">Mentor: ${item.speaker}</p>
        <p class="course-meta">${item.date}</p>
      </div>
      <div class="course-footer">
        <span class="course-price">${formatIDR(item.price)}</span>
        <button <button type="button" class="btn btn-ghost btn-mini btn-open-modal" data-id="${item.id}">
          Materi Kelas
        </button>
        </button>
      </div>
    `;
    target.appendChild(article);
  });
}

// Interaksi modal silabus & detail menggunakan jQuery
$(function () {
  $(document).on("click", ".btn-open-modal", function () {
    const id = $(this).data("id");
    const detail = WORKSHOPS.find((w) => w.id === id);
    if (!detail) return;

    $("#modal-category").text(detail.category);
    $("#modal-title").text(detail.title);
    $("#modal-desc").text(detail.description);
    $("#modal-speaker").text(detail.speaker);
    $("#modal-date").text(detail.date);
    $("#modal-location").text(detail.location);
    $("#modal-quota").text(detail.quota);
    $("#modal-price").text(formatIDR(detail.price));

    const $syllabusList = $("#modal-syllabus").empty();
    detail.syllabus.forEach((point) => {
      $syllabusList.append($("<li>").text(point));
    });

    $("#detail-modal").stop(true, true).fadeIn(180);
  });

  $(".modal-close").on("click", function () {
    $("#detail-modal").fadeOut(160);
  });

  $("#detail-modal").on("click", function (event) {
    if (event.target === this) {
      $(this).fadeOut(160);
    }
  });
});

function renderScheduleRows(list) {
  const tbody = document.getElementById("schedule-body");
  if (!tbody) return;

  tbody.innerHTML = "";
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:1.5rem;">Tidak ada sesi yang cocok dengan pencarianmu.</td></tr>`;
    return;
  }

  list.forEach((w) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${w.date}</td>
      <td><strong>${w.title}</strong></td>
      <td><span class="category-chip">${w.category}</span></td>
      <td>${w.speaker}</td>
      <td>${w.location}</td>
      <td><a href="tiket.html" class="btn btn-primary btn-mini">Daftar</a></td>
    `;
    tbody.appendChild(tr);
  });
}

function setupSchedulePage() {
  const searchEl = document.getElementById("search-input");
  const catEl = document.getElementById("category-filter");
  if (!searchEl || !catEl) return;

  function applyFilter() {
    const q = searchEl.value.trim().toLowerCase();
    const cat = catEl.value;

    const results = WORKSHOPS.filter((w) => {
      const hitText = w.title.toLowerCase().includes(q) || w.speaker.toLowerCase().includes(q);
      const hitCat = cat === "Semua" || w.category === cat;
      return hitText && hitCat;
    });

    renderScheduleRows(results);
  }

  searchEl.addEventListener("input", applyFilter);
  catEl.addEventListener("change", applyFilter);
  renderScheduleRows(WORKSHOPS);
}

function readTickets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTickets(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function renderTickets() {
  const box = document.getElementById("ticket-list");
  if (!box) return;

  const tickets = readTickets();
  if (tickets.length === 0) {
    box.innerHTML = `<p class="muted-small">Belum ada tiket yang diterbitkan di perangkat ini.</p>`;
    return;
  }

  box.innerHTML = "";
  tickets.forEach((t) => {
    const card = document.createElement("div");
    card.className = "ticket-pass";
    card.innerHTML = `
      <div class="ticket-top">
        <span class="kode-badge">${t.code}</span>
        <span class="muted-small">${t.ticketType} • ${t.qty} kursi</span>
      </div>
      <h3>${t.workshopTitle}</h3>
      <p>${t.participant} — ${t.email}</p>
      <p><strong>${t.totalFormatted}</strong> • <small>${t.schedule}</small></p>
    `;
    box.appendChild(card);
  });
}

function setupBookingPage() {
  const form = document.getElementById("booking-form");
  const selectWs = document.getElementById("pilih-workshop");
  if (!form || !selectWs) return;

  WORKSHOPS.forEach((w) => {
    const opt = document.createElement("option");
    opt.value = w.id;
    opt.textContent = `${w.title} (${formatIDR(w.price)})`;
    selectWs.appendChild(opt);
  });

  const typeEl = document.getElementById("jenis-tiket");
  const qtyEl = document.getElementById("jumlah-tiket");
  const promoEl = document.getElementById("kode-promo");
  const totalEl = document.getElementById("total-harga");

  function computeTotal() {
    const chosen = WORKSHOPS.find((w) => w.id === selectWs.value);
    if (!chosen) {
      totalEl.textContent = "Rp 0";
      return 0;
    }

    let unitPrice = chosen.price;
    if (typeEl.value === "VIP") {
      unitPrice += 100000;
    }

    const qty = Math.max(1, parseInt(qtyEl.value, 10) || 1);
    let subtotal = unitPrice * qty;

    if (promoEl.value.trim().toUpperCase() === "FIGMA20") {
      subtotal = Math.round(subtotal * 0.8);
    }

    totalEl.textContent = formatIDR(subtotal);
    return subtotal;
  }

  [selectWs, typeEl, qtyEl, promoEl].forEach((el) => {
    el.addEventListener("input", computeTotal);
    el.addEventListener("change", computeTotal);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameVal = document.getElementById("nama").value.trim();
    const emailVal = document.getElementById("email").value.trim();
    const phoneVal = document.getElementById("telepon").value.trim();
    const wsVal = selectWs.value;

    document.querySelectorAll(".err-text").forEach((el) => (el.textContent = ""));
    let valid = true;

    if (nameVal.length < 3) {
      document.getElementById("err-nama").textContent = "Nama lengkap minimal 3 huruf.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      document.getElementById("err-email").textContent = "Format email tidak valid.";
      valid = false;
    }
    if (!/^\d{10,15}$/.test(phoneVal)) {
      document.getElementById("err-telepon").textContent = "Nomor WhatsApp harus 10–15 digit angka.";
      valid = false;
    }
    if (!wsVal) {
      document.getElementById("err-workshop").textContent = "Silakan pilih sesi workshop terlebih dahulu.";
      valid = false;
    }

    if (!valid) return;

    const chosen = WORKSHOPS.find((w) => w.id === wsVal);
    const totalAmount = computeTotal();
    const qtySafe = Math.max(1, parseInt(qtyEl.value, 10) || 1);

    const newTicket = {
      code: "FG-" + Math.floor(10000 + Math.random() * 90000),
      participant: nameVal,
      email: emailVal,
      phone: phoneVal,
      workshopTitle: chosen.title,
      schedule: chosen.date,
      ticketType: typeEl.value,
      qty: qtySafe,
      totalFormatted: formatIDR(totalAmount)
    };

    const current = readTickets();
    current.unshift(newTicket);
    saveTickets(current);

    alert(`Pendaftaran berhasil! Kode E-Tiket kamu: ${newTicket.code}`);
    form.reset();
    computeTotal();
    renderTickets();
  });

  document.getElementById("clear-tickets").addEventListener("click", function () {
    if (confirm("Hapus semua e-tiket yang tersimpan di browser ini?")) {
      localStorage.removeItem(STORAGE_KEY);
      renderTickets();
    }
  });

  renderTickets();
}

document.addEventListener("DOMContentLoaded", function () {
  renderCatalog();
  setupSchedulePage();
  setupBookingPage();
});