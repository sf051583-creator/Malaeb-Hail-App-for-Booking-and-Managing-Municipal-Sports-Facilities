/**
 * منصة ملاعب حائل – JavaScript
 * حجز بمواعيد + صور حدائق + جدول أوقات
 * وتسجيل الدخول برمز تحقق ثابت
 */

document.addEventListener("DOMContentLoaded", () => {
  initBookingForm();
  initLoginForm();
});

function tx(key, vars) {
  return window.MalaebI18n ? window.MalaebI18n.t(key, vars) : key;
}

function translateField(value) {
  return window.MalaebI18n ? window.MalaebI18n.translateField(value) : value;
}

function translateParkName(parkId, fallback) {
  if (window.MalaebI18n && parkId) {
    return window.MalaebI18n.translatePark(parkId, "name", fallback);
  }
  return fallback || "";
}

function apiMessage(result, fallbackKey) {
  if (result?.message_key && window.MalaebI18n) {
    return window.MalaebI18n.t(result.message_key);
  }
  return result?.message || tx(fallbackKey);
}

/* ---------- صفحة الحجز ---------- */
function initBookingForm() {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const message = document.getElementById("booking-message");
  const parkSelect = document.getElementById("park");
  const fieldSelect = document.getElementById("field-type");
  const dateInput = document.getElementById("booking-date");
  const timeInput = document.getElementById("selected-time");
  const hoursInput = document.getElementById("hours");
  const summary = document.getElementById("booking-summary");
  const scheduleSubtitle = document.getElementById("schedule-subtitle");
  const parkCards = document.querySelectorAll(".park-card");
  const parkMap = document.getElementById("park-map");
  const mapTitle = document.getElementById("map-title");
  const mapFrame = document.getElementById("map-frame");
  const mapPin = document.getElementById("map-pin");
  const mapPinLabel = document.getElementById("map-pin-label");

  const bookedSlots = parseJsonAttr(form.dataset.booked, []);
  const bookedSet = new Set(bookedSlots);

  // منع اختيار تواريخ سابقة
  const today = new Date();
  dateInput.min = formatDateInput(today);
  if (!dateInput.value) {
    dateInput.value = formatDateInput(today);
  }

  parkCards.forEach((card) => {
    card.addEventListener("click", () => selectParkCard(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectParkCard(card);
      }
    });
  });

  parkSelect.addEventListener("change", () => {
    syncParkCardsFromSelect();
    ensureDefaultFieldType();
    const selectedOption = parkSelect.selectedOptions[0];
    if (selectedOption) {
      focusMapOnPark({
        name: selectedOption.value,
        lat: selectedOption.dataset.lat,
        lng: selectedOption.dataset.lng,
        query: selectedOption.dataset.mapQuery,
        parkId: selectedOption.dataset.parkId,
      });
    }
    clearSelectedTime();
    refreshSchedule();
    updateSummary();
  });

  fieldSelect.addEventListener("change", () => {
    clearSelectedTime();
    refreshSchedule();
    updateSummary();
  });

  hoursInput.addEventListener("change", updateSummary);

  document.addEventListener("malaeb:langchange", () => {
    refreshSchedule();
    updateSummary();
    const activeCard = document.querySelector(".park-card.is-active");
    if (activeCard) {
      focusMapOnPark({
        name: activeCard.dataset.parkName,
        lat: activeCard.dataset.lat,
        lng: activeCard.dataset.lng,
        query: activeCard.dataset.mapQuery,
        parkId: activeCard.dataset.parkId,
      });
    } else if (mapTitle) {
      mapTitle.textContent = tx("booking.mapTitle");
    }
  });

  // تفويض النقر على أزرار الأوقات (أكثر ثباتاً)
  document.getElementById("schedule-body")?.addEventListener("click", (event) => {
    const btn = event.target.closest(".slot-btn");
    if (!btn || btn.disabled) {
      if (btn?.disabled) {
        showMessage(message, tx("msg.slotUnavailable"), "error");
      }
      return;
    }

    document.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("is-selected"));
    document.querySelectorAll("#schedule-body tr").forEach((row) => row.classList.remove("is-selected"));

    btn.classList.add("is-selected");
    btn.closest("tr")?.classList.add("is-selected");
    timeInput.value = btn.dataset.time || "";
    showMessage(message, tx("msg.slotSelected", { time: timeInput.value }), "success");
    updateSummary();
  });

  dateInput.addEventListener("change", async () => {
    await reloadBookedSlots();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = form.username.value.trim();
    const park = parkSelect.value;
    const fieldType = fieldSelect.value;
    const bookingDate = dateInput.value;
    const selectedTime = timeInput.value;
    const hours = Number(hoursInput.value);
    const parkId = getSelectedParkId();

    if (!username || !park || !fieldType || !bookingDate || !selectedTime || !hours || hours < 1) {
      showMessage(message, tx("msg.fillAll"), "error");
      return;
    }

    if (isSlotBooked(parkId, fieldType, selectedTime, bookingDate)) {
      showMessage(message, tx("msg.slotBooked"), "error");
      return;
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          park_id: parkId,
          field_type: fieldType,
          booking_date: bookingDate,
          selected_time: selectedTime,
          hours,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        showMessage(message, apiMessage(result, "msg.confirmFailed"), "error");
        return;
      }

      showMessage(message, apiMessage(result, "api.bookingOk"), "success");
      bookedSet.add(`${parkId}|${fieldType}|${selectedTime}|${bookingDate}`);
      clearSelectedTime();
      refreshSchedule();
      updateSummary();
    } catch (error) {
      showMessage(message, tx("msg.networkError"), "error");
    }
  });

  async function reloadBookedSlots() {
    const bookingDate = dateInput.value;
    if (!bookingDate) return;

    try {
      const response = await fetch(`/api/booked-slots?date=${encodeURIComponent(bookingDate)}`);
      const result = await response.json();
      bookedSet.clear();
      (result.slots || []).forEach((slot) => bookedSet.add(slot));
      clearSelectedTime();
      refreshSchedule();
      updateSummary();
    } catch (error) {
      // تجاهل خطأ الشبكة مؤقتاً والاعتماد على البيانات الأولية
    }
  }

  function ensureDefaultFieldType() {
    if (!fieldSelect.value) {
      const firstField = fieldSelect.querySelector('option[value]:not([value=""])');
      if (firstField) {
        fieldSelect.value = firstField.value;
      }
    }
  }

  function selectParkCard(card) {
    parkCards.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });

    card.classList.add("is-active");
    card.setAttribute("aria-pressed", "true");
    parkSelect.value = card.dataset.parkName || "";
    ensureDefaultFieldType();

    focusMapOnPark({
      name: card.dataset.parkName,
      lat: card.dataset.lat,
      lng: card.dataset.lng,
      query: card.dataset.mapQuery,
      parkId: card.dataset.parkId,
    });

    clearSelectedTime();
    refreshSchedule();
    updateSummary();

    // انتقل لجدول الأوقات بعد اختيار الحديقة
    document.getElementById("schedule-table")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  function focusMapOnPark({ name, lat, lng, query, parkId }) {
    if (!parkMap || !lat || !lng) return;

    const displayName = translateParkName(parkId, name);
    const lang = window.MalaebI18n ? window.MalaebI18n.getLang() : "ar";
    const label = encodeURIComponent(query || name || tx("booking.parkFallback"));
    parkMap.src =
      `https://maps.google.com/maps?q=${lat},${lng}+(${label})` +
      `&ll=${lat},${lng}&z=17&hl=${lang}&output=embed`;
    parkMap.title = tx("booking.mapTitleOf", { name: displayName });

    if (mapTitle) {
      mapTitle.textContent = tx("booking.mapLocationOf", { name: displayName });
    }

    if (mapPin && mapPinLabel) {
      mapPin.hidden = false;
      mapPinLabel.textContent = displayName;
    }

    mapFrame?.scrollIntoView({ behavior: "smooth", block: "center" });
    mapFrame?.classList.add("map-highlight");
    window.setTimeout(() => mapFrame?.classList.remove("map-highlight"), 1200);
  }

  function syncParkCardsFromSelect() {
    const selectedOption = parkSelect.selectedOptions[0];
    const parkId = selectedOption?.dataset.parkId || "";

    parkCards.forEach((card) => {
      const active = card.dataset.parkId === parkId;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function getSelectedParkId() {
    const selectedOption = parkSelect.selectedOptions[0];
    return selectedOption?.dataset.parkId || "";
  }

  function isSlotBooked(parkId, fieldType, time, bookingDate = dateInput.value) {
    if (!bookingDate) return false;
    return bookedSet.has(`${parkId}|${fieldType}|${time}|${bookingDate}`);
  }

  function clearSelectedTime() {
    timeInput.value = "";
    document.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("is-selected"));
    document.querySelectorAll("#schedule-body tr").forEach((row) => row.classList.remove("is-selected"));
  }

  function refreshSchedule() {
    const parkId = getSelectedParkId();
    const fieldType = fieldSelect.value;
    const bookingDate = dateInput.value;

    const rows = document.querySelectorAll("#schedule-body tr");

    if (!parkId || !fieldType || !bookingDate) {
      scheduleSubtitle.textContent = tx("booking.scheduleHint");
      rows.forEach((row) => {
        row.classList.remove("is-booked", "is-available", "is-selected");
        row.querySelector(".slot-status").textContent = "—";
        const btn = row.querySelector(".slot-btn");
        btn.disabled = true;
        btn.classList.remove("is-selected");
      });
      return;
    }

    const parkId = getSelectedParkId();
    const parkName = translateParkName(parkId, parkSelect.value);
    scheduleSubtitle.textContent = tx("msg.scheduleOf", {
      park: parkName,
      field: translateField(fieldType),
      date: formatDisplayDate(bookingDate),
    });

    rows.forEach((row) => {
      const time = row.dataset.time;
      const booked = isSlotBooked(parkId, fieldType, time);
      const statusCell = row.querySelector(".slot-status");
      const btn = row.querySelector(".slot-btn");

      row.classList.toggle("is-booked", booked);
      row.classList.toggle("is-available", !booked);
      row.classList.remove("is-selected");

      statusCell.textContent = booked ? tx("booking.booked") : tx("booking.available");
      btn.disabled = booked;
      btn.classList.remove("is-selected");
      btn.textContent = booked ? tx("booking.unavailable") : tx("booking.choose");
    });
  }

  function updateSummary() {
    const username = form.username.value.trim();
    const park = parkSelect.value;
    const fieldType = fieldSelect.value;
    const bookingDate = dateInput.value;
    const selectedTime = timeInput.value;
    const hours = Number(hoursInput.value) || 1;

    if (!park || !fieldType || !bookingDate || !selectedTime) {
      summary.hidden = true;
      summary.innerHTML = "";
      return;
    }

    const endHour = Number(selectedTime.split(":")[0]) + hours;
    const endTime = `${String(endHour).padStart(2, "0")}:00`;
    const parkId = getSelectedParkId();

    summary.hidden = false;
    summary.innerHTML = `
      <strong>${tx("booking.summaryTitle")}</strong>
      <span>${tx("booking.summaryUser", { value: username || "—" })}</span>
      <span>${tx("booking.summaryPark", { value: translateParkName(parkId, park) })}</span>
      <span>${tx("booking.summaryField", { value: translateField(fieldType) })}</span>
      <span>${tx("booking.summaryDate", { value: formatDisplayDate(bookingDate) })}</span>
      <span>${tx("booking.summaryTime", { start: selectedTime, end: endTime })}</span>
    `;
  }

  // تهيئة أولية للجدول حسب تاريخ اليوم
  reloadBookedSlots().finally(() => refreshSchedule());
}

/* ---------- صفحة الدخول عبر توكلنا (محاكاة خدماتي) ---------- */
function initLoginForm() {
  const gate = document.getElementById("tawakkalna-gate");
  const verify = document.getElementById("tawakkalna-verify");
  const success = document.getElementById("tawakkalna-success");
  const loginBtn = document.getElementById("tawakkalna-login-btn");
  const resetBtn = document.getElementById("tawakkalna-reset-btn");
  const statusText = document.getElementById("tawakkalna-status");

  if (!gate || !loginBtn) return;

  // استعادة جلسة تجريبية إن وُجدت
  if (sessionStorage.getItem("malaeb_tawakkalna_login") === "1" && success) {
    gate.hidden = true;
    if (verify) verify.hidden = true;
    success.hidden = false;
  }

  loginBtn.addEventListener("click", () => {
    gate.hidden = true;
    if (success) success.hidden = true;
    if (verify) verify.hidden = false;
    if (statusText) statusText.textContent = tx("login.statusVerify");

    window.setTimeout(() => {
      if (statusText) {
        statusText.textContent = tx("login.statusLink");
      }
    }, 900);

    window.setTimeout(() => {
      if (verify) verify.hidden = true;
      if (success) success.hidden = false;
      sessionStorage.setItem("malaeb_tawakkalna_login", "1");
    }, 1800);
  });

  resetBtn?.addEventListener("click", () => {
    sessionStorage.removeItem("malaeb_tawakkalna_login");
    if (success) success.hidden = true;
    if (verify) verify.hidden = true;
    gate.hidden = false;
  });
}

/* ---------- مساعدات ---------- */
function showMessage(element, text, type) {
  if (!element) return;

  element.hidden = false;
  element.textContent = text;
  element.classList.remove("success", "error");
  element.classList.add(type);
}

function parseJsonAttr(value, fallback) {
  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(isoDate) {
  if (!isoDate) return "—";
  const date = new Date(`${isoDate}T00:00:00`);
  const lang = window.MalaebI18n ? window.MalaebI18n.getLang() : "ar";
  return date.toLocaleDateString(lang === "en" ? "en-GB" : "ar-SA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatArabicDate(isoDate) {
  return formatDisplayDate(isoDate);
}
