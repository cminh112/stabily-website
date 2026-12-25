/* STABILY: hành vi giao diện. Bản dịch nằm trong i18n.js */
document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Menu ---------- */
const nav = $(".site-nav");
const menuButton = $(".menu-toggle");
function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); menuButton.focus(); }
});
document.addEventListener("click", (e) => !e.target.closest(".site-header") && setMenu(false));

/* ---------- Mục đang xem trên thanh điều hướng ---------- */
const sectionLinks = $$('.site-nav a[href^="#"]');
const sectionSpy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    sectionLinks.forEach((a) => {
      const on = a.getAttribute("href") === `#${en.target.id}`;
      a.classList.toggle("is-active", on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });
$$("main > section[id]").forEach((s) => sectionSpy.observe(s));

/* ---------- Hiện dần khi cuộn ---------- */
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-visible"); revealer.unobserve(en.target); }
  });
}, { rootMargin: "0px 0px -8% 0px" });
$$(".reveal, .act").forEach((el) => revealer.observe(el));

/* ---------- Nét run chuyển thành nét êm dưới từng hoạt động (trang trí) ---------- */
$$(".act").forEach((el, k) => {
  let rough = "M0 14", smooth = "M0 14";
  for (let x = 4; x <= 600; x += 4) {
    const env = 0.55 + 0.45 * Math.sin(x / 47 + k * 2);
    const y = 14 + env * (7 * Math.sin(x / 3.1 + k) + 3.5 * Math.sin(x / 1.7 + k * 3));
    rough += `L${x} ${y.toFixed(1)}`;
    smooth += `L${x} ${(14 + 1.6 * Math.sin(x / 60 + k)).toFixed(1)}`;
  }
  el.insertAdjacentHTML("beforeend",
    `<svg viewBox="0 0 600 28" preserveAspectRatio="none" aria-hidden="true"><path class="rough" d="${rough}"/><path class="smooth" d="${smooth}"/></svg>`);
});

/* ---------- Sóng minh họa nguyên lý bù dao động ---------- */
const wave = $(".wave svg");
if (wave) {
  const [trem, comp, res] = [".w-trem", ".w-comp", ".w-res"].map((s) => $(s, wave));
  const draw = (t) => {
    let a = "", b = "", c = "";
    for (let x = 0; x <= 1200; x += 6) {
      const p = x / 34 - t * 1.5;
      const env = 0.72 + 0.28 * Math.sin(x / 190 - t * 0.35);
      const v = env * Math.sin(p) + 0.12 * Math.sin(p * 2.3);
      const on = 1 / (1 + Math.exp(-(x - 420) / 60)); // tín hiệu bù bắt đầu sau khi nhận diện
      const w = -0.72 * on * v;
      const cmd = x ? "L" : "M";
      a += `${cmd}${x} ${(95 - 62 * v).toFixed(1)}`;
      b += `${cmd}${x} ${(95 - 62 * w).toFixed(1)}`;
      c += `${cmd}${x} ${(235 - 46 * (v + w)).toFixed(1)}`;
    }
    trem.setAttribute("d", a); comp.setAttribute("d", b); res.setAttribute("d", c);
  };
  draw(0);
  let raf = 0;
  const loop = (ms) => { draw(ms / 1000); raf = requestAnimationFrame(loop); };
  const waveWatch = new IntersectionObserver(([en]) => {
    cancelAnimationFrame(raf);
    if (en.isIntersecting && !calm.matches) raf = requestAnimationFrame(loop);
  });
  waveWatch.observe(wave);
}

/* ---------- Parallax rất nhẹ cho ảnh sản phẩm ở Hero ---------- */
const heroVisual = $(".hero-visual");
if (heroVisual && !calm.matches) {
  let queued = false;
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      heroVisual.style.translate = `0 ${Math.min(scrollY * 0.05, 40).toFixed(1)}px`;
      queued = false;
    });
  }, { passive: true });
}

/* ---------- Video ---------- */
const video = $(".player video");
if (video) {
  const play = $(".play");
  play.addEventListener("click", () => video.play());
  video.addEventListener("play", () => (play.hidden = true));
  video.addEventListener("ended", () => (play.hidden = false));
}

/* ---------- Thư viện thành tựu ---------- */
const rail = $(".rail");
if (rail) {
  const step = (d) => rail.scrollBy({ left: d * Math.min(rail.clientWidth * 0.7, 640), behavior: calm.matches ? "auto" : "smooth" });
  $$("[data-rail]").forEach((b) => b.addEventListener("click", () => step(Number(b.dataset.rail))));
  rail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
}

/* ---------- Phóng to ảnh ---------- */
const box = $(".lightbox");
if (box) {
  $$(".zoom").forEach((b) => b.addEventListener("click", () => {
    const img = $("img", b);
    $("img", box).src = img.currentSrc || img.src;
    $("img", box).alt = img.alt;
    $("p", box).textContent = img.alt;
    box.showModal();
  }));
  $(".lb-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => e.target === box && box.close());
}

/* ---------- Form Early Access ---------- */
const form = $(".preorder-form");
if (form) {
  const status = $(".form-status", form);
  const fallback = $(".form-fallback", form);
  const submit = $('[type="submit"]', form);
  let summary = "";
  let state = null; // [khóa thông báo, mã đăng ký]
  const say = (key, ref = "") => { state = [key, ref]; status.textContent = window.t(key).replace("{ref}", ref); };

  const check = (el) => {
    const v = el.validity;
    const key = v.valid ? "" : v.valueMissing ? (el.type === "checkbox" ? "err.consent" : "err.required") : el.type === "email" ? "err.email" : "err.phone";
    const label = el.closest("label");
    let msg = $(".err", label);
    if (!key) { msg?.remove(); el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); return true; }
    if (!msg) { msg = document.createElement("em"); msg.className = "err"; msg.id = `${el.id}-err`; label.append(msg); }
    msg.dataset.key = key;
    msg.textContent = window.t(key);
    el.setAttribute("aria-invalid", "true");
    el.setAttribute("aria-describedby", msg.id);
    return false;
  };
  const fields = $$("input, select, textarea", form);
  fields.forEach((el) => el.addEventListener("change", () => el.hasAttribute("aria-invalid") && check(el)));

  document.addEventListener("langchange", () => {
    $$(".err", form).forEach((m) => (m.textContent = window.t(m.dataset.key)));
    if (state) say(...state);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const bad = fields.filter((el) => !check(el));
    if (bad.length) { say("form.fix"); bad[0].focus(); return; }

    const preorder = Object.fromEntries(new FormData(form).entries());
    preorder.createdAt = new Date().toISOString();
    preorder.reference = `STA-${Date.now().toString().slice(-6)}`;

    // Giữ cơ chế cũ: lưu một bản trong trình duyệt của người đăng ký
    try {
      const saved = JSON.parse(localStorage.getItem("stabilyPreorders") || "[]");
      saved.push(preorder);
      localStorage.setItem("stabilyPreorders", JSON.stringify(saved));
    } catch (error) { /* trình duyệt chặn lưu trữ: bỏ qua */ }

    const endpoint = form.dataset.endpoint;
    if (endpoint) {
      submit.disabled = true;
      say("form.sending");
      try {
        const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(preorder) });
        const kq = await r.json();
        if (!kq.ok) throw new Error(kq.error);
        say("form.sent", preorder.reference);
        form.reset();
        submit.disabled = false;
        return;
      } catch (error) { submit.disabled = false; }
    }

    // Chưa có backend (hoặc backend lỗi): soạn sẵn email, người dùng tự bấm Gửi
    summary = $$("label", form).filter((l) => !l.classList.contains("consent")).map((l) => {
      const el = $("input, select, textarea", l);
      const val = el.tagName === "SELECT" ? el.selectedOptions[0].textContent : el.value;
      return `${$("span", l).textContent.replace(" *", "")}: ${val || "-"}`;
    }).join("\n");
    summary = `${window.t("mail.ref")}: ${preorder.reference}\n${summary}`;
    const href = `mailto:stabilyhealth@gmail.com?subject=${encodeURIComponent(`STABILY Early Access ${preorder.reference}`)}&body=${encodeURIComponent(summary)}`;
    $("[data-mail]", form).href = href;
    fallback.hidden = false;
    say("form.mail", preorder.reference);
    location.href = href;
  });

  $("[data-copy]", form).addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(summary); say("form.copied"); } catch (error) { say("form.copyfail"); }
  });
}
