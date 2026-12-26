import { siteConfig } from "./config.js";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const state = {
  category: siteConfig.categories[0].id,
};

function waLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

function defaultWaMessage() {
  return `Halo ${siteConfig.brand.name}, saya ingin konsultasi catering untuk acara di ${siteConfig.brand.serviceArea}.`;
}

function formatPrice(value) {
  return rupiah.format(value);
}

function getPackage(id) {
  return siteConfig.packages.find((item) => item.id === id);
}

function toLocalISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function minOrderDate() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + siteConfig.orderLeadDays);
  return toLocalISODate(date);
}

function formatDateId(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

function renderNav() {
  const desktop = document.getElementById("nav-desktop-list");
  const mobile = document.getElementById("nav-mobile-list");
  const footer = document.getElementById("footer-nav");
  const items = siteConfig.nav
    .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
    .join("");

  desktop.innerHTML = items;
  mobile.innerHTML = items;
  footer.innerHTML = items;
}

function renderHero() {
  const { hero } = siteConfig;
  document.getElementById("hero-badge").textContent = hero.badge;
  document.getElementById("hero-headline").textContent = hero.headline;
  document.getElementById("hero-subheadline").textContent = hero.subheadline;
  document.getElementById("hero-primary-cta").textContent = hero.primaryCta;
  document.getElementById("hero-secondary-cta").textContent = hero.secondaryCta;

  const image = document.getElementById("hero-image");
  image.src = hero.image;
  image.alt = hero.imageAlt;
  image.loading = "eager";
  image.fetchPriority = "high";

  document.getElementById("hero-highlights").innerHTML = hero.highlights
    .map(
      (item) => `<li><strong>${item.label}</strong><span>${item.detail}</span></li>`
    )
    .join("");
}

function renderTabs() {
  const tabs = document.getElementById("package-tabs");
  tabs.innerHTML = siteConfig.categories
    .map(
      (category) => `
        <button
          class="tab"
          type="button"
          role="tab"
          id="tab-${category.id}"
          aria-controls="package-grid"
          aria-selected="${category.id === state.category}"
          data-category="${category.id}"
        >
          ${category.label}
        </button>
      `
    )
    .join("");

  tabs.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.category = tab.dataset.category;
      renderTabs();
      renderPackages();
    });
  });
}

function renderPackages() {
  const category = siteConfig.categories.find((item) => item.id === state.category);
  document.getElementById("tab-caption").textContent = category.description;

  const packages = siteConfig.packages.filter((item) => item.category === state.category);
  document.getElementById("package-grid").innerHTML = packages
    .map(
      (item) => `
        <article class="package-card">
          <img src="${item.image}" alt="${item.imageAlt}" loading="lazy" width="800" height="520" />
          <div class="package-body">
            <div class="package-top">
              <h3>${item.name}</h3>
              <span class="pill">${item.badge}</span>
            </div>
            <p class="price">${formatPrice(item.price)} <small>${item.priceNote}</small></p>
            <p>${item.summary}</p>
            <ul class="package-menu">
              ${item.menu.map((menu) => `<li>${menu}</li>`).join("")}
            </ul>
            <button class="btn btn-primary" type="button" data-order="${item.id}">
              Pesan Paket Ini
            </button>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll("[data-order]").forEach((button) => {
    button.addEventListener("click", () => selectPackage(button.dataset.order));
  });
}

function renderAdvantages() {
  document.getElementById("advantage-grid").innerHTML = siteConfig.advantages
    .map(
      (item, index) => `
        <article class="advantage-card">
          <div class="advantage-icon">${index + 1}</div>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>
      `
    )
    .join("");

  document.getElementById("steps-list").innerHTML = siteConfig.steps
    .map(
      (item) => `
        <li>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </li>
      `
    )
    .join("");
}

function renderGallery() {
  document.getElementById("gallery-grid").innerHTML = siteConfig.gallery
    .map(
      (item) => `
        <figure class="gallery-item">
          <img src="${item.src}" alt="${item.alt}" loading="lazy" width="640" height="480" />
          <figcaption>
            <strong>${item.title}</strong>
            <span>${item.category}</span>
          </figcaption>
        </figure>
      `
    )
    .join("");

  document.getElementById("testimonial-grid").innerHTML = siteConfig.testimonials
    .map(
      (item) => `
        <article class="testimonial-card">
          <div class="quote-mark" aria-hidden="true">“</div>
          <blockquote>${item.quote}</blockquote>
          <div class="testimonial-meta">
            <strong>${item.name}</strong>
            <span>${item.event} · ${item.place}</span>
          </div>
        </article>
      `
    )
    .join("");
}

function renderFaq() {
  const list = document.getElementById("faq-list");
  list.innerHTML = siteConfig.faqs
    .map(
      (item, index) => `
        <article class="faq-item">
          <button
            class="faq-trigger"
            type="button"
            aria-expanded="${index === 0}"
            aria-controls="faq-panel-${index}"
            id="faq-trigger-${index}"
          >
            <span>${item.question}</span>
            <span aria-hidden="true">${index === 0 ? "–" : "+"}</span>
          </button>
          <div
            class="faq-panel"
            id="faq-panel-${index}"
            role="region"
            aria-labelledby="faq-trigger-${index}"
            ${index === 0 ? "" : "hidden"}
          >
            ${item.answer}
          </div>
        </article>
      `
    )
    .join("");

  list.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      list.querySelectorAll(".faq-trigger").forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        other.querySelector("span:last-child").textContent = "+";
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });

      if (!expanded) {
        trigger.setAttribute("aria-expanded", "true");
        trigger.querySelector("span:last-child").textContent = "–";
        document.getElementById(trigger.getAttribute("aria-controls")).hidden = false;
      }
    });
  });
}

function getPackageSelect() {
  return document.getElementById("pilihan-paket");
}

function renderPackageOptions() {
  const select = getPackageSelect();
  const groups = siteConfig.categories
    .map((category) => {
      const options = siteConfig.packages
        .filter((item) => item.category === category.id)
        .map((item) => `<option value="${item.id}">${item.name}</option>`)
        .join("");
      return `<optgroup label="${category.label}">${options}</optgroup>`;
    })
    .join("");

  select.insertAdjacentHTML("beforeend", groups);
}

function updateQuantityUi() {
  const selected = getPackage(getPackageSelect().value);
  const jumlah = document.getElementById("jumlah");
  const label = document.getElementById("jumlah-label");
  const hint = document.getElementById("jumlah-hint");

  if (!selected) {
    label.textContent = "Jumlah Porsi";
    jumlah.min = "1";
    hint.textContent = "Pilih paket dulu untuk melihat minimal pemesanan.";
    return;
  }

  label.textContent = `Jumlah ${selected.unitLabel[0].toUpperCase()}${selected.unitLabel.slice(1)}`;
  jumlah.min = String(selected.minQty);
  jumlah.placeholder = `Minimal ${selected.minQty} ${selected.unitLabel}`;

  if (selected.unit === "tampah") {
    hint.textContent = `Minimal ${selected.minQty} tampah. Satu tampah untuk ${selected.serves} porsi.`;
  } else {
    hint.textContent = `Minimal pemesanan ${selected.minQty} ${selected.unitLabel}.`;
  }
}

function updateEstimate() {
  const selected = getPackage(getPackageSelect().value);
  const qty = Number(document.getElementById("jumlah").value);
  const value = document.getElementById("estimate-value");
  const note = document.getElementById("estimate-note");

  if (!selected || !qty) {
    value.textContent = "Pilih paket dan jumlah";
    note.textContent = "Perhitungan otomatis berdasarkan paket dan jumlah.";
    return;
  }

  const total = selected.price * qty;
  value.textContent = formatPrice(total);

  if (qty < selected.minQty) {
    note.textContent = `Jumlah masih di bawah minimal ${selected.minQty} ${selected.unitLabel}. Estimasi tetap ditampilkan sebagai contoh.`;
    return;
  }

  if (selected.unit === "tampah") {
    note.textContent = `${qty} tampah × ${formatPrice(selected.price)}. Belum termasuk ongkos antar jika ada.`;
  } else {
    note.textContent = `${qty} ${selected.unitLabel} × ${formatPrice(selected.price)}. Belum termasuk ongkos antar jika ada.`;
  }
}

function selectPackage(packageId) {
  const selected = getPackage(packageId);
  if (!selected) return;

  const select = getPackageSelect();
  const jumlah = document.getElementById("jumlah");
  select.value = selected.id;
  jumlah.value = String(selected.minQty);
  updateQuantityUi();
  updateEstimate();

  document.getElementById("pesan").scrollIntoView({ behavior: "smooth", block: "start" });
  document.getElementById("nama").focus({ preventScroll: true });
}

function setupFloatingWhatsApp() {
  const button = document.getElementById("float-wa");
  const formSection = document.getElementById("pesan");
  if (!button || !formSection || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      button.classList.toggle("is-hidden", entry.isIntersecting);
    },
    { threshold: 0.18 }
  );

  observer.observe(formSection);
}

function setupWhatsAppLinks() {
  const href = waLink(defaultWaMessage());
  ["header-wa", "mobile-wa", "hero-secondary-cta", "float-wa"].forEach((id) => {
    document.getElementById(id).href = href;
  });

  const footerWa = document.getElementById("footer-wa");
  footerWa.href = href;
  footerWa.textContent = `${siteConfig.whatsappDisplay} (placeholder)`;
}

function setupMobileNav() {
  const toggle = document.getElementById("menu-toggle");
  const panel = document.getElementById("mobile-nav");

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Buka menu" : "Tutup menu");
    panel.hidden = open;
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka menu");
      panel.hidden = true;
    });
  });
}

function setupForm() {
  const form = document.getElementById("order-form");
  const tanggal = document.getElementById("tanggal");
  const error = document.getElementById("form-error");
  tanggal.min = minOrderDate();

  getPackageSelect().addEventListener("change", () => {
    const selected = getPackage(getPackageSelect().value);
    const jumlah = document.getElementById("jumlah");
    if (selected && (!jumlah.value || Number(jumlah.value) < selected.minQty)) {
      jumlah.value = String(selected.minQty);
    }
    updateQuantityUi();
    updateEstimate();
  });

  document.getElementById("jumlah").addEventListener("input", updateEstimate);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    error.hidden = true;

    const nama = document.getElementById("nama").value.trim();
    const paketId = getPackageSelect().value;
    const jumlah = Number(document.getElementById("jumlah").value);
    const tanggalValue = document.getElementById("tanggal").value;
    const alamat = document.getElementById("alamat").value.trim();
    const catatan = document.getElementById("catatan").value.trim();
    const selected = getPackage(paketId);

    if (!nama || !selected || !jumlah || !tanggalValue || !alamat) {
      error.textContent = "Lengkapi nama, paket, jumlah, tanggal acara, dan alamat dulu ya.";
      error.hidden = false;
      return;
    }

    if (jumlah < selected.minQty) {
      error.textContent = `Minimal pemesanan ${selected.name} adalah ${selected.minQty} ${selected.unitLabel}.`;
      error.hidden = false;
      return;
    }

    if (tanggalValue < minOrderDate()) {
      error.textContent = "Pemesanan paling lambat H-2. Silakan pilih tanggal yang lebih longgar.";
      error.hidden = false;
      return;
    }

    const total = selected.price * jumlah;
    const message = [
      `Halo ${siteConfig.brand.name}, saya ingin memesan catering.`,
      "",
      `Nama: ${nama}`,
      `Paket: ${selected.name}`,
      `Jumlah: ${jumlah} ${selected.unitLabel}`,
      `Tanggal acara: ${formatDateId(tanggalValue)}`,
      `Area/Alamat: ${alamat}`,
      `Catatan: ${catatan || "-"}`,
      `Estimasi harga: ${formatPrice(total)}`,
      "",
      "Mohon info ketersediaan, ongkos antar, dan langkah DP. Terima kasih.",
    ].join("\n");

    window.open(waLink(message), "_blank", "noopener,noreferrer");
  });
}

function renderFooter() {
  document.getElementById("footer-area").textContent = siteConfig.brand.serviceArea;
  document.getElementById("footer-area-2").textContent = siteConfig.brand.serviceArea;
  document.getElementById("footer-note").textContent = siteConfig.footerNote;
  document.getElementById("year").textContent = String(new Date().getFullYear());
}

function init() {
  renderNav();
  renderHero();
  renderTabs();
  renderPackages();
  renderAdvantages();
  renderGallery();
  renderFaq();
  renderPackageOptions();
  renderFooter();
  setupWhatsAppLinks();
  setupFloatingWhatsApp();
  setupMobileNav();
  setupForm();
  updateQuantityUi();
  updateEstimate();
}

init();
