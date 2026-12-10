/* WasteHeat Marine - script.js */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* 1. Sticky navbar shadow + tombol to-top (pengganti stickyHeader jQuery BMT) */
  const nav = $("#nav"), toTop = $("#toTop");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", scrollY > 10);
    toTop.classList.toggle("show", scrollY > 600);
  }, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* 2. Mobile menu (pengganti MeanMenu) */
  $("#burger").addEventListener("click", () => nav.classList.toggle("open"));
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  /* 3. Active link saat scroll (IntersectionObserver) */
  const links = $$("#navLinks a");
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["home", "layanan", "cara-kerja", "status", "faq", "tim"].forEach(id => spy.observe(document.getElementById(id)));

  /* 4. Scroll reveal (pengganti viewportchecker + animate.css) */
  const rev = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
  }, { threshold: .12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + "ms"; rev.observe(el); });

  /* 6. Tabs fase */
  const tabs = $$(".phase-tabs [role=tab]");
  const selectTab = btn => {
    tabs.forEach(b => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
    });
    $$(".phase").forEach(p => p.classList.toggle("active", p.id === "phase-" + btn.dataset.phase));
  };
  tabs.forEach((btn, i) => {
    btn.addEventListener("click", () => selectTab(btn));
    btn.addEventListener("keydown", e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      selectTab(next); next.focus();
    });
  });

  /* 7. FAQ accordion */
  $$(".faq-item button").forEach(btn => btn.addEventListener("click", () => {
    const item = btn.parentElement, ans = $(".ans", item), isOpen = item.classList.contains("open");
    $$(".faq-item").forEach(i => { i.classList.remove("open"); $(".ans", i).style.maxHeight = null; });
    if (!isOpen) { item.classList.add("open"); ans.style.maxHeight = ans.scrollHeight + "px"; }
  }));

  /* 8. Status order (DEMO, data statis; nanti diganti fetch ke backend) */
  const STATUSES = [
    ["Brief diterima", "Tim meninjau brief Anda"],
    ["Penawaran dikirim", "Cek email dan halaman penawaran"],
    ["Deal", "Uang muka diterima"],
    ["Pengumpulan data", "Unggah data lengkap kapal"],
    ["Dalam analisis", "Konsultan mitra sedang bekerja"],
    ["Review mutu", "Kami memeriksa laporan"],
    ["Laporan diserahkan", "Unduh laporan dan jadwalkan Q&A"],
    ["Selesai", "Pelunasan diterima"]
  ];
  const DEMO = { "WHM-DEMO": 4 };          // indeks status saat ini
  const timeline = $("#timeline");
  const renderTimeline = current => {
    timeline.innerHTML = STATUSES.map(([t, d], i) => {
      const cls = current < 0 ? "" : i < current ? "done" : i === current ? "now" : "";
      return `<li class="${cls}">${t}<small>${d}</small></li>`;
    }).join("");
  };
  renderTimeline(-1);
  $("#trackForm").addEventListener("submit", e => {
    e.preventDefault();
    const id = $("#ticketInput").value.trim().toUpperCase();
    const msg = $("#trackMsg");
    if (id in DEMO) { renderTimeline(DEMO[id]); msg.textContent = `Tiket ${id}: ${STATUSES[DEMO[id]][0]}`; }
    else { renderTimeline(-1); msg.textContent = id ? "Tiket tidak ditemukan. Untuk demo, gunakan WHM-DEMO." : "Masukkan nomor tiket."; }
  });

  /* 9. Form brief: validasi + tiket (belum terkirim ke server) */
  const form = $("#briefForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    $$("[required]", form).forEach(input => {
      const valid = input.type === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value) :
                    input.type === "number" ? Number(input.value) >= 1 : input.value.trim() !== "";
      input.closest(".field").classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    if (!$("#consent").checked) { ok = false; alertConsent(); }
    if (!ok) { $(".invalid input, .invalid select", form)?.focus(); return; }

    const data = Object.fromEntries(new FormData(form));
    data.data = $$("input[name=data]:checked", form).map(c => c.value);
    console.log("Brief (siap dikirim ke backend):", data);

    const ticket = "WHM-" + Date.now().toString(36).toUpperCase().slice(-6);
    $(".form-body", form).style.display = "none";
    $("#ticketNo").textContent = "No. tiket: " + ticket;
    $("#formSuccess").style.display = "block";
  });
  function alertConsent() {
    const c = $(".consent"); c.style.color = "var(--heat-3)";
    setTimeout(() => c.style.color = "", 1800);
  }
  $$("[required]", form).forEach(i => i.addEventListener("input", () => i.closest(".field").classList.remove("invalid")));

  /* 10. Estimasi biaya. HARGA = harga per kapal per proyek (Rupiah).
     null = belum diisi; tampil "Hubungi kami". Isi sesuai matriks harga tim. */
  const HARGA = {
    "Kapal kargo / bulk carrier":   { checkup: 1320000, plan: 2640000, monitor: 4400000 },
    "Kapal tanker":                 { checkup: 1440000, plan: 2880000, monitor: 4800000 },
    "Kapal penumpang / ferry":      { checkup: 1260000, plan: 2520000, monitor: 4200000 },
    "Kapal tunda (tug) / tongkang": { checkup: 1080000, plan: 2160000, monitor: 3600000 },
    "Kapal ikan":                   { checkup: 1020000, plan: 2040000, monitor: 3400000 }
  };
  const LAYANAN_KEY = ["checkup", "plan", "monitor"];
  const estKapal = $("#estKapal"), estLayanan = $("#estLayanan"), estJumlah = $("#estJumlah");
  const rupiah = n => "Rp" + n.toLocaleString("id-ID");
  const updateEstimate = () => {
    const n = Math.max(1, parseInt(estJumlah.value, 10) || 1);
    const base = HARGA[estKapal.value]?.[LAYANAN_KEY[estLayanan.selectedIndex]];
    $("#estPrice").textContent = base ? rupiah(base * n) : "Hubungi kami";
    $("#estMeta").textContent = `${n} kapal · Per proyek`;
  };
  [estKapal, estLayanan, estJumlah].forEach(el => el.addEventListener("input", updateEstimate));
  updateEstimate();

  /* Tombol Ajukan: isi otomatis formulir dengan pilihan estimasi */
  $("#estAjukan").addEventListener("click", () => {
    $("#kapal").value = estKapal.value;
    $("#jenisLayanan").value = estLayanan.value;
    $("#jumlah").value = Math.max(1, parseInt(estJumlah.value, 10) || 1);
    ["#kapal", "#jenisLayanan", "#jumlah"].forEach(s => $(s).closest(".field").classList.remove("invalid"));
  });

  $("#year").textContent = new Date().getFullYear();
})();
