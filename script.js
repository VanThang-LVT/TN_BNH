/* ==========================================================================
   Thư Mời Tốt Nghiệp — Bùi Ngọc Hoàng (NTTU 2026)
   Chỉ cần chỉnh sửa đối tượng CONFIG bên dưới nếu muốn đổi thông tin sự kiện.
   ========================================================================== */

const CONFIG = {
  fullName: "Bùi Ngọc Hoàng",
  degreeTitle: "Tân Kỹ Sư Công Nghệ Ô Tô",
  university: "Trường Đại học Nguyễn Tất Thành",
  campus: "Cơ sở An Phú Đông",
  address: "331A–331B Đỗ Mười (Quốc lộ 1A cũ), Phường An Phú Đông, TP. Hồ Chí Minh (Quận 12 cũ)",
  addressCardHtml: "Cơ sở An Phú Đông<br />331A–331B Đỗ Mười (QL1A cũ), P. An Phú Đông, TP.HCM",
  mapQuery: "Trường Đại học Nguyễn Tất Thành 331 Quốc lộ 1A An Phú Đông Quận 12 TP.HCM",
  mapsLink: "https://maps.app.goo.gl/VXMchcWVQnjEtd6D9",
  // Tọa độ chính xác lấy từ link Google Maps của cơ sở An Phú Đông
  mapCoords: [10.8598939, 106.7065509],
  mapZoom: 16,

  // Thời gian theo múi giờ Việt Nam (GMT+7)
  eventStartISO: "2026-12-27T09:00:00+07:00",
  eventEndISO: "2026-12-27T12:00:00+07:00",

  // Thông tin liên hệ (thay bằng SĐT, Zalo & link Facebook thật của bạn)
  contact: {
    phone: "0847497277",
    phoneDisplay: "0847 497 277",
    zaloUrl: "https://zalo.me/0847497277",
    zaloLabel: "Bùi Ngọc Hoàng",
    facebookUrl: "https://www.facebook.com/ngochoang.bui.96199",
    facebookLabel: "Bùi Ngọc Hoàng",
  },

  // Cấu hình Supabase để lưu & hiển thị lời chúc chung cho tất cả mọi người
  supabase: {
    url: "https://vbatmulximkylwqyivlc.supabase.co",
    publishableKey: "sb_publishable_eoXuTaaLEtytjNjSbzTSdQ_s4ZNyLle",
    table: "wishes",
    refreshIntervalMs: 30000,
  },

  defaultGuest: "Quý Gia Đình, Thầy Cô & Bạn Bè",
  storageKey: "bnh_graduation_wishes_2026_v1",
};

// ==========================================================================
// Helpers
// ==========================================================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function pad2(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

// ==========================================================================
// Apply Venue & Maps Config
// ==========================================================================

function applyVenueConfig() {
  const venueName = $("#venueName");
  const venueCampus = $("#venueCampus");
  const venueAddressText = $("#venueAddressText");
  const cardVenueAddress = $("#cardVenueAddress");
  const mapsLink = $("#googleMapsLink");

  if (venueName) venueName.textContent = CONFIG.university;
  if (venueCampus) venueCampus.textContent = CONFIG.campus;
  if (venueAddressText) venueAddressText.textContent = CONFIG.address;
  if (cardVenueAddress) cardVenueAddress.innerHTML = CONFIG.addressCardHtml;

  const targetMapsUrl =
    CONFIG.mapsLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapQuery)}`;

  if (mapsLink && mapsLink.href !== targetMapsUrl) {
    mapsLink.href = targetMapsUrl;
  }

  initCampusMap(targetMapsUrl);
}

let campusMapInstance = null;

function initCampusMap(mapsUrl) {
  const container = $("#campusMap");
  if (!container) return;

  if (typeof window.L === "undefined") {
    container.innerHTML = "";
    const fallback = document.createElement("div");
    fallback.className = "map-fallback";

    const msg = document.createElement("p");
    msg.textContent = "Nhấn nút bên dưới để mở bản đồ chỉ đường trên Google Maps.";

    const btn = document.createElement("a");
    btn.className = "btn btn-navy btn-sm";
    btn.href = mapsUrl;
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.textContent = "Mở Google Maps";

    fallback.appendChild(msg);
    fallback.appendChild(btn);
    container.appendChild(fallback);
    return;
  }

  const coords = CONFIG.mapCoords || [10.8598939, 106.7065509];
  const map = window.L.map(container, {
    center: coords,
    zoom: CONFIG.mapZoom || 16,
    scrollWheelZoom: false,
    zoomControl: true,
    attributionControl: true,
  });
  campusMapInstance = map;

  window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);

  const pinIcon = window.L.divIcon({
    className: "nttu-pin-wrap",
    html:
      '<div class="nttu-pin">' +
      '<span class="nttu-pin-pulse"></span>' +
      '<span class="nttu-pin-head">' +
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 3L2 8l10 5 10-5-10-5zm-6 7.4V15c0 2.2 2.7 4 6 4s6-1.8 6-4v-4.6l-6 3-6-3z"/>' +
      "</svg>" +
      "</span>" +
      "</div>",
    iconSize: [40, 40],
    iconAnchor: [20, 38],
    popupAnchor: [0, -34],
  });

  const popupNode = document.createElement("div");
  const titleEl = document.createElement("strong");
  titleEl.className = "map-popup-title";
  titleEl.textContent = CONFIG.university;

  const subEl = document.createElement("span");
  subEl.className = "map-popup-sub";
  subEl.textContent = `${CONFIG.campus} • 09:00, 27/12/2026`;

  const linkEl = document.createElement("a");
  linkEl.className = "map-popup-link";
  linkEl.href = mapsUrl;
  linkEl.target = "_blank";
  linkEl.rel = "noopener noreferrer";
  linkEl.textContent = "Chỉ đường Google Maps →";

  popupNode.appendChild(titleEl);
  popupNode.appendChild(subEl);
  popupNode.appendChild(linkEl);

  const marker = window.L.marker(coords, { icon: pinIcon }).addTo(map);
  marker.bindPopup(popupNode, { closeButton: true, autoPan: true }).openPopup();

  const refreshSize = () => map.invalidateSize({ animate: false });
  setTimeout(refreshSize, 150);
  setTimeout(refreshSize, 600);
  window.addEventListener("resize", refreshSize);
  window.addEventListener("load", refreshSize);

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(() => refreshSize());
    observer.observe(container);
  }
}

// ==========================================================================
// Apply Contact Info Config (Phone, Zalo, Facebook)
// ==========================================================================

function applyContactConfig() {
  const { phone, phoneDisplay, zaloUrl, zaloLabel, facebookUrl, facebookLabel } = CONFIG.contact;
  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

  const phoneLink = $("#contactPhoneLink");
  const phoneText = $("#contactPhoneText");
  const zaloLink = $("#contactZaloLink");
  const zaloText = $("#contactZaloText");
  const fbLink = $("#contactFbLink");
  const fbText = $("#contactFbText");

  const footerPhone = $("#footerPhoneLink");
  const footerZalo = $("#footerZaloLink");
  const footerFb = $("#footerFbLink");

  if (phoneLink) phoneLink.href = telHref;
  if (phoneText) phoneText.textContent = phoneDisplay || phone;
  if (zaloLink) zaloLink.href = zaloUrl;
  if (zaloText) zaloText.textContent = zaloLabel;
  if (fbLink) fbLink.href = facebookUrl;
  if (fbText) fbText.textContent = facebookLabel;

  if (footerPhone) footerPhone.href = telHref;
  if (footerZalo) footerZalo.href = zaloUrl;
  if (footerFb) footerFb.href = facebookUrl;

  const copyPhoneBtn = $("#copyPhoneBtn");
  copyPhoneBtn?.addEventListener("click", async () => {
    const ok = await copyText(phone);
    showToast(ok ? `Đã sao chép SĐT: ${phoneDisplay || phone}` : "Không thể tự động sao chép SĐT.");
  });
}

// ==========================================================================
// Guest Personalization (?guest=...)
// ==========================================================================

function getGuestNameFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("guest") || params.get("to") || "";
  const cleaned = raw.trim().slice(0, 60);
  return cleaned || null;
}

function applyGuestGreeting() {
  const guest = getGuestNameFromUrl();
  const display = guest || CONFIG.defaultGuest;

  const envelopeGuest = $("#envelopeGuestName");
  const heroGuest = $("#heroGuestName");
  const letterGuest = $("#letterGuestName");
  const rsvpNameInput = $("#guestNameInput");

  if (envelopeGuest) envelopeGuest.textContent = display;
  if (heroGuest) heroGuest.textContent = display;
  if (letterGuest) {
    letterGuest.textContent = guest ? `${guest} thân mến` : `${CONFIG.defaultGuest} thân mến`;
  }
  if (rsvpNameInput && guest) {
    rsvpNameInput.value = guest;
  }
}

// ==========================================================================
// Envelope Cover Opening
// ==========================================================================

function setupEnvelope() {
  const overlay = $("#envelopeOverlay");
  const openBtn = $("#openEnvelopeBtn");
  if (!overlay || !openBtn) {
    document.body.classList.remove("envelope-locked");
    return;
  }

  const openInvitation = () => {
    overlay.classList.add("is-open");
    document.body.classList.remove("envelope-locked");
    triggerConfetti(90);
    setTimeout(() => {
      overlay.setAttribute("aria-hidden", "true");
      campusMapInstance?.invalidateSize({ animate: false });
    }, 650);
  };

  openBtn.addEventListener("click", openInvitation);

  // Also allow Enter key when envelope is open
  overlay.addEventListener("keydown", (e) => {
    if (e.key === "Escape") openInvitation();
  });
}

// ==========================================================================
// Countdown Timer
// ==========================================================================

function setupCountdown() {
  const targetMs = new Date(CONFIG.eventStartISO).getTime();
  const daysEl = $("#cdDays");
  const hoursEl = $("#cdHours");
  const minutesEl = $("#cdMinutes");
  const secondsEl = $("#cdSeconds");
  const grid = $("#countdownGrid");
  const doneMsg = $("#countdownDoneMsg");
  const heading = $("#countdownHeading");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const update = () => {
    const now = Date.now();
    const diff = targetMs - now;

    if (diff <= 0) {
      if (grid) grid.hidden = true;
      if (doneMsg) doneMsg.hidden = false;
      if (heading) heading.textContent = "Chào mừng đến ngày lễ tốt nghiệp!";
      return false;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    daysEl.textContent = pad2(days);
    hoursEl.textContent = pad2(hours);
    minutesEl.textContent = pad2(minutes);
    secondsEl.textContent = pad2(seconds);
    return true;
  };

  if (update()) {
    const timer = setInterval(() => {
      if (!update()) clearInterval(timer);
    }, 1000);
  }
}

// ==========================================================================
// Calendar Link (Google Calendar)
// ==========================================================================

function toUtcCalendarString(isoString) {
  const d = new Date(isoString);
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function setupCalendarActions() {
  const title = `Lễ Tốt Nghiệp — ${CONFIG.fullName} (${CONFIG.degreeTitle})`;
  const location = `${CONFIG.university} - ${CONFIG.campus}, ${CONFIG.address}`;
  const details =
    `Trân trọng kính mời tham dự Lễ Tốt Nghiệp của ${CONFIG.fullName} (${CONFIG.degreeTitle}) tại ${CONFIG.university}.\n` +
    `Đón khách & chụp ảnh từ 08:30, khai mạc lúc 09:00 sáng Chủ Nhật 27/12/2026.\n` +
    `Bản đồ: ${CONFIG.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapQuery)}`}`;

  const startUtc = toUtcCalendarString(CONFIG.eventStartISO);
  const endUtc = toUtcCalendarString(CONFIG.eventEndISO);

  const gcalLink = $("#googleCalendarLink");
  if (gcalLink) {
    const url = new URL("https://calendar.google.com/calendar/render");
    url.searchParams.set("action", "TEMPLATE");
    url.searchParams.set("text", title);
    url.searchParams.set("dates", `${startUtc}/${endUtc}`);
    url.searchParams.set("location", location);
    url.searchParams.set("details", details);
    gcalLink.href = url.toString();
  }
}

// ==========================================================================
// Copy Address Button
// ==========================================================================

function setupCopyAddress() {
  const btn = $("#copyAddressBtn");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const fullAddress = `${CONFIG.university} - ${CONFIG.campus}, ${CONFIG.address}`;
    const ok = await copyText(fullAddress);
    showToast(ok ? "Đã sao chép địa chỉ trường!" : "Không thể tự động sao chép, vui lòng chọn văn bản.");
  });
}

// ==========================================================================
// RSVP & LocalStorage Guestbook
// ==========================================================================

function loadWishes() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(wishes.slice(0, 50)));
  } catch {
    // ignore storage quota errors
  }
}

function createWishCard(entry, isPinned = false) {
  const card = document.createElement("article");
  card.className = isPinned ? "wish-card pinned" : "wish-card";

  const top = document.createElement("div");
  top.className = "wish-top";

  const author = document.createElement("span");
  author.className = "wish-author";
  author.textContent = entry.name;

  const badge = document.createElement("span");
  badge.className = "wish-badge";
  badge.textContent = entry.attendance;

  top.appendChild(author);
  top.appendChild(badge);

  const text = document.createElement("p");
  text.className = "wish-text";
  text.textContent = entry.wish;

  const meta = document.createElement("div");
  meta.className = "wish-meta";
  meta.textContent = isPinned
    ? "Lời nhắn từ chủ nhân buổi lễ"
    : `${entry.count} • ${entry.timeLabel}`;

  card.appendChild(top);
  card.appendChild(text);
  card.appendChild(meta);
  return card;
}

function getSupabaseConfig() {
  const cfg = CONFIG.supabase;
  if (!cfg || !cfg.url || !cfg.publishableKey || !cfg.table) return null;
  return {
    baseUrl: cfg.url.replace(/\/+$/, ""),
    publishableKey: cfg.publishableKey.trim(),
    table: cfg.table.trim(),
    refreshIntervalMs: cfg.refreshIntervalMs || 30000,
  };
}

function getSupabaseHeaders(extra = {}) {
  const cfg = getSupabaseConfig();
  const headers = { apikey: cfg.publishableKey, ...extra };
  // Chỉ gửi Authorization Bearer khi dùng JWT anon key cũ (bắt đầu bằng "eyJ")
  if (cfg.publishableKey.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${cfg.publishableKey}`;
  }
  return headers;
}

function formatWishTimestamp(isoOrLabel) {
  if (!isoOrLabel) return "";
  const date = new Date(isoOrLabel);
  if (Number.isNaN(date.getTime())) return String(isoOrLabel);
  try {
    const parts = new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour12: false,
    }).formatToParts(date);
    const get = (t) => parts.find((p) => p.type === t)?.value || "00";
    return `${get("hour")}:${get("minute")} • ${get("day")}/${get("month")}/${get("year")}`;
  } catch {
    return `${pad2(date.getHours())}:${pad2(date.getMinutes())} • ${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
  }
}

let currentWishes = loadWishes();
let wishesSyncStarted = false;

function setWishesStatus(message, isError = false) {
  let statusEl = $("#wishesStatus");
  if (!statusEl) {
    const list = $("#wishesList");
    if (!list || !list.parentNode) return;
    statusEl = document.createElement("p");
    statusEl.id = "wishesStatus";
    statusEl.className = "wishes-status";
    list.parentNode.insertBefore(statusEl, list);
  }
  if (!message) {
    statusEl.hidden = true;
    statusEl.textContent = "";
    statusEl.classList.remove("is-error");
    return;
  }
  statusEl.hidden = false;
  statusEl.textContent = message;
  statusEl.classList.toggle("is-error", isError);
}

function renderWishes(entries = currentWishes) {
  const list = $("#wishesList");
  const countEl = $("#wishesCount");
  if (!list) return;

  list.innerHTML = "";

  const pinnedEntry = {
    name: CONFIG.fullName,
    attendance: "Tân Kỹ Sư 2026",
    wish: "Cảm ơn bạn đã ghé thăm thiệp mời tốt nghiệp của Hoàng! Hãy để lại xác nhận và vài dòng lưu bút để cùng lưu giữ kỷ niệm ngày 27/12/2026 nhé.",
  };

  list.appendChild(createWishCard(pinnedEntry, true));
  entries.forEach((entry) => list.appendChild(createWishCard(entry, false)));

  if (countEl) {
    const total = entries.length + 1;
    countEl.textContent = `${total} lời nhắn`;
  }
}

async function fetchWishesFromSupabase({ silent = false } = {}) {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    renderWishes(loadWishes());
    return;
  }

  if (!silent && currentWishes.length === 0) {
    setWishesStatus("Đang tải lời chúc từ mọi người...");
  }

  const endpoint = `${cfg.baseUrl}/rest/v1/${encodeURIComponent(cfg.table)}?select=id,name,attendance,count,wish,created_at&order=created_at.desc&limit=100`;
  try {
    const res = await fetch(endpoint, {
      method: "GET",
      headers: getSupabaseHeaders({ Accept: "application/json" }),
      cache: "no-store",
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status}${errText ? `: ${errText}` : ""}`);
    }

    const rows = await res.json();
    currentWishes = (Array.isArray(rows) ? rows : []).map((row) => ({
      id: row.id,
      name: String(row.name || ""),
      attendance: String(row.attendance || "Sẽ đến tham dự"),
      count: String(row.count || "1 người"),
      wish: String(row.wish || ""),
      timeLabel: formatWishTimestamp(row.created_at),
    }));

    saveWishes(currentWishes);
    renderWishes(currentWishes);
    setWishesStatus("");
  } catch (err) {
    console.error("Không tải được lời chúc từ Supabase:", err);
    if (!silent) {
      setWishesStatus(
        "Chưa thể đồng bộ lời chúc trực tuyến. Vui lòng kiểm tra kết nối mạng hoặc thử tải lại trang.",
        true
      );
    }
    renderWishes(currentWishes);
  }
}

async function insertWishToSupabase(entry) {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;

  const endpoint = `${cfg.baseUrl}/rest/v1/${encodeURIComponent(cfg.table)}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: getSupabaseHeaders({
      "Content-Type": "application/json",
      Accept: "application/json",
      Prefer: "return=representation",
    }),
    body: JSON.stringify({
      name: entry.name,
      attendance: entry.attendance,
      count: entry.count,
      wish: entry.wish,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}${errText ? `: ${errText}` : ""}`);
  }

  const rows = await res.json().catch(() => []);
  const saved = Array.isArray(rows) && rows[0] ? rows[0] : null;
  if (!saved) {
    return {
      ...entry,
      timeLabel: formatWishTimestamp(new Date().toISOString()),
    };
  }
  return {
    id: saved.id,
    name: String(saved.name || entry.name),
    attendance: String(saved.attendance || entry.attendance),
    count: String(saved.count || entry.count),
    wish: String(saved.wish || entry.wish),
    timeLabel: formatWishTimestamp(saved.created_at),
  };
}

function startWishesSync() {
  const cfg = getSupabaseConfig();
  renderWishes(currentWishes);
  if (!cfg || wishesSyncStarted) return;
  wishesSyncStarted = true;

  fetchWishesFromSupabase();

  setInterval(() => {
    if (document.visibilityState === "visible") {
      fetchWishesFromSupabase({ silent: true });
    }
  }, cfg.refreshIntervalMs);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      fetchWishesFromSupabase({ silent: true });
    }
  });
}

function setupCustomSelects(onChangeCallback) {
  const selects = $$(".custom-select");

  const closeAll = (except = null) => {
    selects.forEach((select) => {
      if (select === except) return;
      const trigger = select.querySelector(".custom-select-trigger");
      const menu = select.querySelector(".custom-select-menu");
      select.classList.remove("is-open");
      trigger?.setAttribute("aria-expanded", "false");
      if (menu) menu.hidden = true;
    });
  };

  selects.forEach((select) => {
    const trigger = select.querySelector(".custom-select-trigger");
    const label = select.querySelector(".custom-select-label");
    const hiddenInput = select.querySelector('input[type="hidden"]');
    const menu = select.querySelector(".custom-select-menu");
    const options = Array.from(select.querySelectorAll(".custom-select-option"));
    if (!trigger || !label || !hiddenInput || !menu) return;

    const chooseOption = (opt) => {
      const value = opt.dataset.value || "";
      hiddenInput.value = value;
      label.textContent = opt.textContent.trim();
      options.forEach((item) => {
        const selected = item === opt;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.tabIndex = selected ? 0 : -1;
      });
      closeAll();
      trigger.focus();
      onChangeCallback?.(select.dataset.selectName, value);
    };

    const openMenu = () => {
      closeAll(select);
      select.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      menu.hidden = false;
      const current = options.find((o) => o.classList.contains("is-selected")) || options[0];
      setTimeout(() => current?.focus(), 0);
    };

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      if (select.classList.contains("is-open")) {
        closeAll();
      } else {
        openMenu();
      }
    });

    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        openMenu();
      }
    });

    options.forEach((opt, index) => {
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        chooseOption(opt);
      });

      opt.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          chooseOption(opt);
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          options[(index + 1) % options.length]?.focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          options[(index - 1 + options.length) % options.length]?.focus();
        } else if (e.key === "Escape") {
          e.preventDefault();
          closeAll();
          trigger.focus();
        }
      });
    });
  });

  document.addEventListener("click", () => closeAll());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });
}

function setupRsvpForm() {
  const form = $("#rsvpForm");
  const nameInput = $("#guestNameInput");
  const attendanceInput = $("#attendanceValue");
  const countInput = $("#guestCountValue");
  const countGroup = $("#guestCountGroup");
  const wishInput = $("#wishTextarea");
  const successBox = $("#rsvpSuccessBox");
  const successText = $("#rsvpSuccessText");
  const copyMsgBtn = $("#copyRsvpMessageBtn");

  if (!form) return;

  let lastGeneratedMessage = "";

  const syncCountVisibility = () => {
    if (!countGroup) return;
    const isRemote = (attendanceInput?.value || "").includes("từ xa");
    countGroup.hidden = isRemote;
  };

  setupCustomSelects((name) => {
    if (name === "attendance") syncCountVisibility();
  });
  syncCountVisibility();

  // Quick-wish suggestion chips
  $$(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (!wishInput) return;
      wishInput.value = chip.dataset.wish || "";
      wishInput.focus();
    });
  });

  const submitBtn = form.querySelector('button[type="submit"]');
  const submitLabel = submitBtn?.querySelector("span");
  const defaultSubmitText = submitLabel?.textContent || "Gửi Lời Chúc & Xác Nhận";
  let isSubmitting = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = (nameInput?.value || "").trim();
    const wish = (wishInput?.value || "").trim();
    const attendance = attendanceInput?.value || "Sẽ đến tham dự";
    const count = attendance.includes("từ xa") ? "Từ xa" : countInput?.value || "1 người";

    if (!name) {
      showToast("Bạn vui lòng nhập tên của mình nhé!");
      nameInput?.focus();
      return;
    }

    if (!wish) {
      showToast("Hãy gửi đôi lời chúc đến Tân Kỹ Sư Hoàng nhé!");
      wishInput?.focus();
      return;
    }

    isSubmitting = true;
    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = "Đang gửi lời chúc...";

    try {
      const payload = { name, attendance, count, wish };
      let savedEntry;

      if (getSupabaseConfig()) {
        savedEntry = await insertWishToSupabase(payload);
        const deduped = currentWishes.filter((item) => !savedEntry.id || item.id !== savedEntry.id);
        currentWishes = [savedEntry, ...deduped];
      } else {
        savedEntry = { ...payload, timeLabel: formatWishTimestamp(new Date().toISOString()) };
        currentWishes = [savedEntry, ...loadWishes()];
      }

      saveWishes(currentWishes);
      renderWishes(currentWishes);
      setWishesStatus("");

      lastGeneratedMessage =
        `Xin chào Hoàng!\n` +
        `Mình là: ${name}\n` +
        `Trạng thái: ${attendance}${count !== "Từ xa" ? ` (${count})` : ""}\n` +
        `Lời chúc: "${wish}"\n` +
        `Hẹn gặp nhau tại Lễ Tốt Nghiệp sáng 27/12/2026 nha!`;

      if (successBox && successText) {
        successText.textContent = `Đã lưu lời chúc của "${name}" lên sổ lưu bút để Hoàng và mọi người cùng xem.`;
        successBox.hidden = false;
      }

      if (wishInput) wishInput.value = "";
      triggerConfetti(80);
      showToast("Đã gửi lời chúc thành công! 🎉");
    } catch (err) {
      console.error("Lỗi khi gửi lời chúc lên Supabase:", err);
      showToast("Chưa gửi được lời chúc, vui lòng kiểm tra mạng và thử lại!");
    } finally {
      isSubmitting = false;
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = defaultSubmitText;
    }
  });

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener("click", async () => {
      if (!lastGeneratedMessage) return;
      const ok = await copyText(lastGeneratedMessage);
      showToast(ok ? "Đã sao chép tin nhắn xác nhận gửi Hoàng!" : "Không thể sao chép tự động.");
    });
  }
}

// ==========================================================================
// Personalized Share Link Modal
// ==========================================================================

function setupShareModal() {
  const params = new URLSearchParams(window.location.search);
  const isHostMode = params.get("host") === "1";

  const hostActions = $("#hostHeaderActions");
  const modal = $("#shareModal");
  const openBtn = $("#openShareModalBtn");
  const closeBtn = $("#closeShareModalBtn");
  const guestInput = $("#customGuestInput");
  const previewText = $("#sharePreviewText");
  const urlInput = $("#generatedShareUrl");
  const copyBtn = $("#copyShareUrlBtn");

  // Ẩn hoàn toàn nút tạo link mời riêng đối với khách thông thường.
  // Chỉ chủ thiệp mở thêm tham số ?host=1 mới nhìn thấy công cụ này.
  if (!isHostMode) {
    hostActions?.setAttribute("hidden", "");
    modal?.setAttribute("hidden", "");
    return;
  }

  hostActions?.removeAttribute("hidden");
  if (!modal || !guestInput || !urlInput) return;

  const updateUrl = () => {
    const guest = guestInput.value.trim();
    const baseClean = window.location.protocol === "file:"
      ? window.location.href.split("?")[0].split("#")[0]
      : `${window.location.origin}${window.location.pathname}`;
    const url = guest ? `${baseClean}?guest=${encodeURIComponent(guest)}` : baseClean;

    urlInput.value = url;
    if (previewText) {
      previewText.textContent = `Trân trọng kính mời: ${guest || CONFIG.defaultGuest}`;
    }
  };

  const openModal = () => {
    modal.hidden = false;
    updateUrl();
    setTimeout(() => guestInput.focus(), 60);
  };

  const closeModal = () => {
    modal.hidden = true;
  };

  openBtn?.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  guestInput.addEventListener("input", updateUrl);

  copyBtn?.addEventListener("click", async () => {
    const ok = await copyText(urlInput.value);
    showToast(ok ? "Đã sao chép đường dẫn thiệp mời riêng!" : "Không thể sao chép tự động.");
  });
}

// ==========================================================================
// Scroll Effects & Reveal
// ==========================================================================

function setupScrollEffects() {
  const header = $("#siteHeader");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const reveals = $$(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

// ==========================================================================
// Lightweight Gold & Navy Confetti Celebration
// ==========================================================================

let confettiFrame = null;
const particles = [];

function triggerConfetti(count = 75) {
  if (prefersReducedMotion) return;
  const canvas = $("#confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();

  const colors = ["#E5B526", "#F7DC88", "#FFFFFF", "#1D56B5", "#D9A71C"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.25 + (Math.random() - 0.5) * 80,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 9 - 3,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      gravity: 0.22 + Math.random() * 0.1,
      alpha: 1,
    });
  }

  if (confettiFrame) return;

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      if (p.y > canvas.height * 0.72) {
        p.alpha -= 0.024;
      }

      if (p.alpha <= 0 || p.y > canvas.height + 30) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      ctx.restore();
    }

    if (particles.length > 0) {
      confettiFrame = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiFrame = null;
    }
  };

  confettiFrame = requestAnimationFrame(tick);
}

// ==========================================================================
// Initialize
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  applyVenueConfig();
  applyContactConfig();
  applyGuestGreeting();
  setupEnvelope();
  setupCountdown();
  setupCalendarActions();
  setupCopyAddress();
  startWishesSync();
  setupRsvpForm();
  setupShareModal();
  setupScrollEffects();

  const celebrateBtn = $("#celebrateBtn");
  celebrateBtn?.addEventListener("click", () => {
    triggerConfetti(100);
    showToast("Chúc mừng Tân Kỹ Sư Bùi Ngọc Hoàng! 🎓");
  });
});
