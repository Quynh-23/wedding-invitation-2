// Wedding invitation interactions
const weddingDate = new Date("2026-12-20T10:00:00+07:00");
const ids = ["countDays", "countHours", "countMinutes", "countSeconds"];

function updateTimer() {
  const remaining = weddingDate.getTime() - Date.now();
  const values = remaining > 0 ? [
    Math.floor(remaining / 86400000),
    Math.floor(remaining / 3600000) % 24,
    Math.floor(remaining / 60000) % 60,
    Math.floor(remaining / 1000) % 60
  ] : [0, 0, 0, 0];

  values.forEach((value, index) => {
    const element = document.getElementById(ids[index]);
    if (element) element.textContent = String(value).padStart(index === 0 ? 3 : 2, "0");
  });
}
updateTimer();
setInterval(updateTimer, 1000);

// December 2026 calendar, Monday-first.
const daysEl = document.getElementById("calendarDays");
if (daysEl) {
  const offset = (new Date(2026, 11, 1).getDay() + 6) % 7;
  for (let i = 0; i < offset; i++) daysEl.appendChild(document.createElement("span"));
  for (let day = 1; day <= 31; day++) {
    const cell = document.createElement("span");
    cell.textContent = day;
    if (day === 20) {
      cell.className = "wedding-day";
      cell.setAttribute("aria-label", "Ngày cưới, 20 tháng 12 năm 2026");
    }
    daysEl.appendChild(cell);
  }
}

// Floating menu.
const menuButton = document.getElementById("quickMenu");
const menuPanel = document.getElementById("menuPanel");
if (menuButton && menuPanel) {
  menuButton.addEventListener("click", () => {
    const open = menuPanel.classList.toggle("open");
    menuPanel.setAttribute("aria-hidden", String(!open));
    menuButton.setAttribute("aria-expanded", String(open));
  });
  menuPanel.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menuPanel.classList.remove("open");
    menuPanel.setAttribute("aria-hidden", "true");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

// Music controls. The first play attempt is made directly inside the user's
// "Mở thiệp" click handler to comply with browser autoplay policies.
const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

function syncMusicButton(isPlaying) {
  if (!musicButton) return;
  musicButton.classList.toggle("playing", isPlaying);
  musicButton.setAttribute("aria-label", isPlaying ? "Tắt nhạc" : "Bật nhạc");
  musicButton.setAttribute("aria-pressed", String(isPlaying));
}

async function startMusicFromUserGesture() {
  if (!music) return false;
  try {
    await music.play();
    syncMusicButton(true);
    return true;
  } catch (error) {
    // Music may still be blocked or unavailable; the visible music button
    // remains available so the guest can retry manually.
    syncMusicButton(false);
    return false;
  }
}

if (musicButton && music) {
  musicButton.addEventListener("click", async () => {
    if (music.paused) {
      await startMusicFromUserGesture();
    } else {
      music.pause();
      syncMusicButton(false);
    }
  });
}

// Confetti burst: lightweight Canvas animation, triggered once on opening.
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  context.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ["#762322", "#a93232", "#d9b77e", "#f4e8d5", "#d99a9c", "#fffaf2"];
  const particles = [];
  const total = Math.min(150, Math.max(85, Math.round(width * height / 8500)));

  for (let i = 0; i < total; i++) {
    const side = i % 2 === 0 ? 0.18 : 0.82;
    particles.push({
      x: width * (side + (Math.random() - 0.5) * 0.22),
      y: -20 - Math.random() * height * 0.22,
      vx: (Math.random() - 0.5) * 3.6 + (side < 0.5 ? 1.15 : -1.15),
      vy: 1.8 + Math.random() * 3.3,
      gravity: 0.025 + Math.random() * 0.035,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.16,
      w: 4 + Math.random() * 6,
      h: 7 + Math.random() * 9,
      color: colors[Math.floor(Math.random() * colors.length)],
      sway: Math.random() * 0.08,
      phase: Math.random() * Math.PI * 2
    });
  }

  const start = performance.now();
  const duration = 4600;

  function frame(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    context.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx + Math.sin(elapsed * 0.003 + p.phase) * p.sway;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.spin;

      const fade = progress > 0.72 ? Math.max(0, (1 - progress) / 0.28) : 1;
      context.save();
      context.globalAlpha = fade;
      context.translate(p.x, p.y);
      context.rotate(p.rotation);
      context.fillStyle = p.color;
      context.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      context.restore();
    });

    if (progress < 1 && particles.some(p => p.y < height + 30)) {
      requestAnimationFrame(frame);
    } else {
      context.clearRect(0, 0, width, height);
    }
  }
  requestAnimationFrame(frame);
}

// Reveal sections when they enter the viewport.
function initScrollReveal() {
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!revealItems.length) return;

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("reveal-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: "0px 0px -7% 0px",
    threshold: 0.12
  });

  revealItems.forEach(item => observer.observe(item));
}

// Open invitation: dismiss cover, unlock scrolling, start music, celebrate.
const gate = document.getElementById("invitationGate");
const openButton = document.getElementById("openInvitation");
let invitationHasOpened = false;

if (gate && openButton) {
  openButton.addEventListener("click", async () => {
    if (invitationHasOpened) return;
    invitationHasOpened = true;

    document.body.classList.remove("invitation-locked");
    document.body.classList.add("invitation-open");
    gate.setAttribute("aria-hidden", "true");

    // Start playback while still in the trusted user-activation event.
    await startMusicFromUserGesture();
    launchConfetti();
    initScrollReveal();

    window.setTimeout(() => {
      gate.remove();
    }, 950);
  });
} else {
  initScrollReveal();
}

// RSVP: gửi thẳng tới Google Sheet đang được project tham chiếu sử dụng.
// Giữ nguyên Web App URL đã deploy, không tạo Sheet hoặc endpoint mới.
const RSVP_SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycby4-rHgBOXwZWKRG777xKBWK6Q-3pGsyO44gyrI8Xhog5YxiuOdCSf3J7V_J8PUhELtog/exec";
const RSVP_SHEET_URL = "https://docs.google.com/spreadsheets/d/16CoRjtLjZhVX6q96H24lLf5oBUO9C-h7Nyv6UNfJL2g/edit";
const rsvpForm = document.getElementById("rsvpForm");

if (rsvpForm) {
  rsvpForm.addEventListener("submit", event => {
    event.preventDefault();

    const form = event.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]');
    const messageBox = document.getElementById("rsvpMessage");
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const attendance = String(formData.get("attendance") || "").trim();
    const count = String(formData.get("guestCount") || "1").trim();
    const message = String(formData.get("guestWish") || "").trim();
    const requestId = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : String(Date.now()) + "-" + Math.random().toString(36).slice(2);

    if (!name) {
      document.getElementById("guestName")?.focus();
      if (messageBox) messageBox.textContent = "Bạn vui lòng nhập họ và tên nhé.";
      return;
    }

    if (!(RSVP_SHEETS_ENDPOINT.startsWith("https://script.google.com/macros/s/") && RSVP_SHEETS_ENDPOINT.endsWith("/exec"))) {
      if (messageBox) messageBox.textContent = "Đường dẫn Google Sheets chưa hợp lệ. Vui lòng liên hệ cô dâu chú rể.";
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "ĐANG GỬI...";
    }
    if (messageBox) messageBox.textContent = "Đang gửi xác nhận và lời chúc của bạn...";

    // POST qua iframe để tương thích với Google Apps Script và tránh CORS/preflight.
    const frameName = "rsvp-submit-frame-" + requestId.replace(/[^a-zA-Z0-9_-]/g, "");
    const iframe = document.createElement("iframe");
    iframe.name = frameName;
    iframe.title = "RSVP submission";
    iframe.setAttribute("aria-hidden", "true");
    iframe.style.display = "none";
    document.body.appendChild(iframe);

    const hiddenForm = document.createElement("form");
    hiddenForm.method = "POST";
    hiddenForm.action = RSVP_SHEETS_ENDPOINT;
    hiddenForm.target = frameName;
    hiddenForm.style.display = "none";

    const fields = {
      name,
      attendance,
      count,
      message,
      requestId
    };
    Object.entries(fields).forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      hiddenForm.appendChild(input);
    });
    document.body.appendChild(hiddenForm);

    let completed = false;
    const resetSubmitButton = () => {
      if (!submitButton) return;
      submitButton.disabled = false;
      submitButton.textContent = "Gửi xác nhận";
    };
    const cleanup = () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timeoutId);
      hiddenForm.remove();
      window.setTimeout(() => iframe.remove(), 1000);
    };
    const onMessage = event => {
      // requestId liên kết chính xác phản hồi với lượt gửi hiện tại.
      if (!event.data || event.data.requestId !== requestId) return;
      if (event.data.type !== "rsvp_saved") return;

      completed = true;
      cleanup();

      if (event.data.success === true) {
        if (messageBox) messageBox.textContent = "Cảm ơn bạn! Xác nhận tham dự và lời chúc đã được gửi thành công.";
        form.reset();
        if (typeof launchConfetti === "function") launchConfetti();
      } else {
        console.error("Google Sheets RSVP error:", event.data.error || "Unknown error");
        if (messageBox) messageBox.textContent = "Chưa lưu được phản hồi. Bạn vui lòng thử lại sau nhé.";
      }
      resetSubmitButton();
    };

    window.addEventListener("message", onMessage);
    const timeoutId = window.setTimeout(() => {
      if (completed) return;
      cleanup();
      if (messageBox) messageBox.textContent = "Chưa nhận được xác nhận từ Google Sheets. Bạn kiểm tra kết nối rồi thử lại nhé.";
      resetSubmitButton();
    }, 25000);

    hiddenForm.submit();
  });
}
