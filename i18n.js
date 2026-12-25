/* Song ngữ VI / EN.
   - Tiếng Việt: viết trực tiếp trong HTML (data-i18n="khóa"), được đọc lại khi tải trang.
   - Tiếng Anh: viết trong bảng EN bên dưới, cùng khóa.
   - Thuộc tính: data-i18n-alt, data-i18n-aria-label, data-i18n-placeholder, data-i18n-content.
   - Thông báo do JavaScript tạo: bảng MSG (cả hai ngôn ngữ). */
(() => {
  const EN = {
    "meta.home.title": "STABILY | Wearable Tremor Stabilization",
    "meta.home.desc": "STABILY is a wearable in development, designed to help reduce involuntary hand tremor in people with Parkinson's disease and essential tremor while preserving intentional movement in daily life.",
    "meta.buy.title": "Join Early Access | STABILY",
    "meta.buy.desc": "Join Early Access for updates on testing and upcoming versions of STABILY, a wearable in development to help reduce hand tremor.",
    "skip": "Skip to main content",
    "nav.label": "Main navigation", "nav.toggle": "Open or close menu", "lang.label": "Language",
    "nav.problem": "Problem", "nav.solution": "Solution", "nav.technology": "Technology", "nav.validation": "Validation", "nav.recognition": "Recognition", "nav.team": "Team",
    "cta.early": "Join Early Access",

    "hero.lead": "A wearable developed to help reduce involuntary hand tremor while preserving the ability to make intentional movements in everyday life.",
    "hero.cta1": "Explore the solution", "hero.cta2": "Watch testing",
    "trait.1": "Non-invasive", "trait.2": "Real-time", "trait.3": "Personalized",

    "problem.title": "Tremor is more than a symptom. It is <em>a barrier to independence.</em>",
    "problem.n1": "11.7 <small>million+</small>", "problem.t1": "people worldwide have Parkinson's disease.",
    "problem.n2": "67.6 <small>thousand</small>", "problem.t2": "new cases annually in Southeast Asia.",
    "problem.n3": "&gt;100 <small>million</small>", "problem.t3": "people worldwide suffer from essential tremor.",
    "source": "Sources for Parkinson's figures:",
    "acts.title": "The smallest tasks become the hardest",
    "acts.1": "Eating", "acts.2": "Writing and signing", "acts.3": "Holding objects", "acts.4": "Using electronic devices",

    "solution.title": "Help reduce tremor. <em>Preserve intentional movement.</em>",
    "solution.body": "STABILY is worn on the wrist and works as an active physical stabilization system. It does not act on the nervous system or muscles. Instead, it generates a mechanical oscillation to counter tremor in real time.",
    "bubble.1": "Real-time Detection", "bubble.2": "Active Stabilization", "bubble.3": "Adaptive Control", "bubble.4": "Non-invasive Design", "bubble.5": "Personalized Assistance",
    "stage.note": "Adaptive Control and Personalized Assistance are in development.",
    "inside.title": "A layered structure in one compact body.",
    "inside.1t": "Housing and controls", "inside.1d": "Large corner buttons that are easy to find by touch.",
    "inside.2t": "Round display", "inside.2d": "Shows status, mode and battery level.",
    "inside.3t": "Processing unit", "inside.3d": "Reads motion signals and computes the response.",
    "inside.4t": "Power and actuation", "inside.4d": "Generates mechanical oscillation and delivers it to the wrist.",
    "inside.5t": "Frame and base", "inside.5d": "Keeps the device close to the wrist during movement.",
    "inside.note": "Product design images. The units used in testing are prototypes and may look different.",

    "tech.title": "Countering tremor <em>with an anti-phase oscillation.</em>",
    "wave.1": "Tremor signal", "wave.2": "Compensation signal", "wave.3": "Remaining motion", "wave.note": "Illustration of the principle, not measured data.",
    "step.1t": "Detect", "step.1d": "Motion sensors capture and analyze movement signals from the wrist.",
    "step.2t": "Understand", "step.2d": "Signal processing and algorithms identify the characteristics of tremor, working toward separating involuntary from intentional movement.",
    "step.3t": "Stabilize", "step.3d": "The actuator produces a physical counter-oscillation to help stabilize movement.",
    "status.nowT": "Implemented in the prototype",
    "status.now1": "Motion sensing directly at the wrist", "status.now2": "Tremor detection through frequency analysis", "status.now3": "Vibration actuator triggered when tremor is detected", "status.now4": "On-device status display",
    "status.nextT": "In research and development",
    "status.next1": "On-device TinyML model to distinguish tremor from intentional movement", "status.next2": "Adaptive control based on each person's tremor profile", "status.next3": "Connection between the device and the STABILY app",

    "val.title": "Beyond the concept. <em>Tested in the real world.</em>",
    "crst.title": "CRST drawing: the same task, before and with the device", "crst.body": "Participants trace spirals and straight lines on a CRST template. These are scans of the actual sheets, with the pen strokes unaltered.",
    "zoom.hint": "Select an image to enlarge it.",
    "crst.before": "Before", "crst.with": "With STABILY",
    "signal.title": "Tremor signal before and after using the device", "signal.before": "Before", "signal.after": "After",
    "signal.n1": "~47%", "signal.t1": "reduction in RMS amplitude", "signal.n2": "45–50%", "signal.t2": "reduction in peak-to-peak amplitude", "signal.n3": "40–55%", "signal.t3": "reduction in spatial deviation while drawing", "signal.n4": "5.5–6.2 Hz", "signal.t4": "recorded tremor frequency",
    "signal.note": "<strong>Preliminary prototype results.</strong> These figures do not represent treatment efficacy and have not been confirmed across the wider patient population.",
    "users.title": "15 people tried the device and shared feedback",
    "users.n1": "93.3%", "users.t1": "willing to continue using it (14 of 15)", "users.n2": "4.53<small>/5</small>", "users.t2": "perceived support in reducing tremor", "users.n3": "4.22<small>/5</small>", "users.t3": "average experience score",
    "gallery.title": "From our testing sessions",

    "video.title": "See STABILY <em>in action.</em>", "video.label": "STABILY testing video", "video.play": "Play video",
    "video.note": "This video follows one participant's experience with the prototype. Results may vary from person to person.",

    "partner.cap": "Partnership", "partner.title": "Building with <em>healthcare partners.</em>",
    "partner.name": "Hoang Long General Clinic", "partner.meta": "Hoang Long Clinic Co., Ltd., Ninh Binh, Vietnam. Memorandum of Understanding dated 19 August 2026.",
    "partner.1": "Professional advice within the clinic's scope of expertise", "partner.2": "Feedback on usability, user needs and product direction", "partner.3": "Introductions to suitable experts or participants where conditions allow",
    "partner.note": "The memorandum expresses an intention to cooperate. It is not a commercial contract or an endorsement of device efficacy. Personal details, signatures and seals have been redacted.",

    "market.cap": "Market validation", "market.title": "Interest from <em>patients and their families.</em>",
    "market.1": "people on the waitlist", "market.2": "completed surveys", "market.n3": "90.7%", "market.3": "survey completion rate", "market.n4": "4.2<small>/5</small>", "market.4": "average purchase intent", "market.5": "beta testing volunteers",
    "market.note": "Survey data collected by the STABILY team. Waitlist sign-ups and purchase intent are not sales.",

    "care.cap": "Connected care", "care.title": "One ecosystem, <em>connected care.</em>", "care.tag": "In Development",
    "care.demo": "Demo interface with sample data. The app is not yet fully connected to the device.",
    "care.1t": "Users", "care.1d": "Follow daily progress and stay independent.", "care.2t": "Caregivers", "care.2d": "Stay informed about a loved one and receive relevant alerts.", "care.3t": "Doctors and specialists", "care.3d": "Gain additional objective data to consult during visits.", "care.4t": "Healthcare institutions", "care.4d": "Support validation and remote follow-up in rehabilitation.",
    "care.note": "These are Planned Features on the roadmap and are not available on the current prototype.",

    "awards.title": "Recognized <em>for innovation.</em>", "rail.prev": "Previous", "rail.next": "Next", "rail.label": "Recognition gallery",
    "aw.1": "Top Prize", "aw.2": "Second Prize", "aw.3": "Third Prize", "aw.7": "Program participation",

    "team.title": "Engineering, medicine and business <em>in one team.</em>",
    "team.g1": "Founder & Leadership", "team.g2": "Core Team", "team.g3": "Advisors",

    "final.title": "Join STABILY on the road to validation.", "final.body": "Sign up for updates on testing sessions and upcoming versions.",
    "footer.nav": "Footer links",
    "footer.disclaimer": "STABILY is in research, development and validation. It does not replace medical advice or treatment.",
    "lb.label": "Enlarged image", "lb.close": "Close",

    "alt.duo": "Two white STABILY devices with grey straps, one showing the front and one showing the back",
    "alt.hand": "A participant's hand tracing a spiral on a test sheet",
    "alt.front": "Front of the STABILY device, its round display showing ACTIVE",
    "alt.exploded": "Exploded view of STABILY: housing, display, processing board, battery, actuator and base",
    "alt.wave": "Illustration: tremor signal, anti-phase compensation signal and remaining motion",
    "alt.crst1": "CRST drawing sheet before using the device, with shaky lines that stray from the guide",
    "alt.crst2": "CRST drawing sheet with STABILY on, with visibly steadier lines",
    "alt.sig1": "Acceleration over time before using the device", "alt.sig2": "Acceleration over time after using the device",
    "alt.g1": "A participant wearing STABILY during the drawing task", "alt.g2": "The STABILY team with a participant at home, the participant's face obscured", "alt.g3": "The team guiding a session and recording results at a participant's workplace", "alt.g4": "A hand wearing STABILY, drawing on a CRST sheet", "alt.g5": "An outdoor testing session with completed drawing sheets", "alt.g6": "A participant and the team holding result sheets",
    "alt.mou1": "First page of the memorandum between the STABILY project team and Hoang Long Clinic, personal details redacted", "alt.mou2": "Last page of the memorandum, signature and seal redacted",
    "alt.app": "Three demo screens of the STABILY app: home, history and device",
    "aw.1a": "The STABILY team receiving the Top Prize at VSIC 2026 (South Site)", "aw.2a": "The STABILY team receiving the Second Prize at APEC Innovation 2026", "aw.3a": "The STABILY team receiving the Third Prize at InnoStar 2026", "aw.4a": "The STABILY team on stage at Startup Challenge 2026", "aw.5a": "Startup Program 2026 announcement of STABILY's Third Prize", "aw.6a": "Certificate of the Third Prize at HITC InnoStar 2026", "aw.7a": "Singapore Investment Call delegation at SMU",

    "buy.title": "Be among the first to experience <em>STABILY.</em>",
    "buy.lead": "Join the Early Access list for updates on testing, and we will contact you when a suitable version becomes available.",
    "buy.p1": "Free to join, no online payment", "buy.p2": "Priority updates about testing groups",
    "buy.card": "Product information", "buy.priceLabel": "Target list price", "buy.price": "$200 USD", "buy.priceNote": "Target price per device, subject to change. The product is in development and validation and is not yet on sale.",
    "form.title": "Your details", "form.body": "Fields marked * are required.",
    "form.name": "Full name *", "form.phone": "Phone number *", "form.city": "City or province", "form.buyer": "Who are you registering for? *", "form.choose": "Select an option",
    "form.b1": "Myself", "form.b2": "A family member", "form.b3": "A clinic or rehabilitation center", "form.b4": "Interested as a partner",
    "form.tremor": "Current tremor level *", "form.t1": "Mild: occasionally affects tasks", "form.t2": "Moderate: affects daily activities", "form.t3": "Severe: often needs assistance", "form.t4": "Not sure, need advice",
    "form.qty": "Quantity of interest", "form.q1": "1 device", "form.q2": "2 devices", "form.q3": "3–5 devices", "form.q4": "More than 5 devices",
    "form.time": "Preferred timing", "form.m1": "As soon as testing opens", "form.m2": "Within the next 3–6 months", "form.m3": "Updates only for now",
    "form.msg": "Additional notes", "form.msgPh": "For example: tremor when writing or holding a glass",
    "form.consent": "I agree that STABILY may use the information above, including my tremor level, to contact me about the Early Access program. *",
    "form.copy": "Copy registration details", "form.reopen": "Reopen email",
    "after.title": "What happens next", "after.1": "We confirm your contact details and needs.", "after.2": "We discuss fit and the conditions for joining a test.", "after.3": "We notify you about testing sessions or the next version.",
    "after.note": "STABILY is a movement stabilization device under research. It does not replace medical advice or treatment."
  };

  const MSG = {
    vi: {
      "form.fix": "Vui lòng kiểm tra lại các mục được đánh dấu.", "form.sending": "Đang gửi…",
      "form.sent": "Đã nhận đăng ký {ref}. Đội ngũ STABILY sẽ liên hệ với bạn.",
      "form.mail": "Còn một bước: nội dung đăng ký {ref} đã được soạn sẵn trong ứng dụng email. Hãy bấm Gửi để hoàn tất. Nếu email không mở, bạn có thể sao chép nội dung và gửi tới stabilyhealth@gmail.com hoặc gọi 0365 675 136.",
      "form.copied": "Đã sao chép. Hãy dán vào email gửi tới stabilyhealth@gmail.com.", "form.copyfail": "Trình duyệt không cho sao chép. Vui lòng gọi 0365 675 136.",
      "err.required": "Vui lòng điền mục này.", "err.email": "Email chưa đúng định dạng, ví dụ ten@gmail.com.", "err.phone": "Số điện thoại cần ít nhất 8 chữ số.", "err.consent": "Vui lòng đồng ý để chúng tôi có thể liên hệ.",
      "mail.ref": "Mã đăng ký"
    },
    en: {
      "form.fix": "Please check the highlighted fields.", "form.sending": "Sending…",
      "form.sent": "Registration {ref} received. The STABILY team will contact you.",
      "form.mail": "One more step: registration {ref} is ready in your email app. Press Send to complete it. If no email opened, copy the details and send them to stabilyhealth@gmail.com, or call +84 365 675 136.",
      "form.copied": "Copied. Paste it into an email to stabilyhealth@gmail.com.", "form.copyfail": "Your browser blocked copying. Please call +84 365 675 136.",
      "err.required": "Please complete this field.", "err.email": "Please enter a valid email, such as name@gmail.com.", "err.phone": "Please enter at least 8 digits.", "err.consent": "Please agree so that we can contact you.",
      "mail.ref": "Registration code"
    }
  };

  const KEY = "stabilyLang";
  const ATTRS = ["alt", "aria-label", "placeholder", "content"];
  const items = []; // [phần tử, thuộc tính hoặc null, khóa, tiếng Việt]
  document.querySelectorAll("[data-i18n]").forEach((el) => items.push([el, null, el.dataset.i18n, el.innerHTML]));
  ATTRS.forEach((a) => document.querySelectorAll(`[data-i18n-${a}]`).forEach((el) => items.push([el, a, el.getAttribute(`data-i18n-${a}`), el.getAttribute(a)])));

  let lang = "vi";
  window.t = (key) => MSG[lang][key] ?? key;
  function setLang(next, save) {
    lang = next === "en" ? "en" : "vi";
    document.documentElement.lang = lang;
    items.forEach(([el, attr, key, vi]) => {
      const text = lang === "en" ? EN[key] : vi;
      if (text === undefined) return console.warn("Thiếu bản dịch:", key);
      attr ? el.setAttribute(attr, text) : (el.innerHTML = text);
    });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    if (save) try { localStorage.setItem(KEY, lang); } catch (error) { /* bỏ qua */ }
    document.dispatchEvent(new Event("langchange"));
  }
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang, true)));
  let saved = "vi";
  try { saved = localStorage.getItem(KEY) || "vi"; } catch (error) { /* bỏ qua */ }
  if (saved === "en") setLang("en", false);
})();
