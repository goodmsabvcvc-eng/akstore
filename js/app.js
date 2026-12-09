/* AK Store — ordering flow */
(function () {
  "use strict";

  var ICONS = {
    dish: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a7.31 7.31 0 0 0 10 10Z"/><path d="m9 15 3-3"/><path d="M17 13a6 6 0 0 0-6-6"/><path d="M21 13A10 10 0 0 0 11 3"/></svg>',
    power: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 0 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/></svg>',
    buy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M15.5 9.5 12 7l-3.5 2.5"/></svg>',
    sell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 17V7M8.5 14.5 12 17l3.5-2.5"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 10-10"/><path d="m15.5 7.5 3 3"/><path d="m18.5 4.5 3 3"/></svg>',
    idcard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5.5 17a2.5 2.5 0 0 1 5 0"/><path d="M14 9h5M14 12.5h5M14 16h3"/></svg>',
    bill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    billdown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="m9 9 2.5 2.5L15 8"/><path d="m15 14-6-6" opacity="0"/><path d="M9 15h6"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    devices: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="12" height="8" x="2" y="4" rx="1.5"/><rect width="8" height="6" x="14" y="14" rx="1.5"/><path d="M6 16h4M8 12v4"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>'
  };

  var CAT_NAMES = { starlink: "خدمات Starlink", usdt: "خدمات USDT" };

  var state = {
    config: null,
    service: null,
    values: {},
    ref: null,
    waUrl: null,
    step: 1
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function waLink(message) {
    return "https://wa.me/" + state.config.whatsapp + "?text=" + encodeURIComponent(message);
  }

  function generalMessage() {
    return "السلام عليكم " + state.config.brand + "،\nلدي استفسار عن خدماتكم.";
  }

  function makeRef() {
    return "AK-" + Math.floor(1000 + Math.random() * 9000);
  }

  /* ---------- render services ---------- */
  function renderServices() {
    ["starlink", "usdt"].forEach(function (cat) {
      var grid = $("#grid-" + cat);
      state.config.services.filter(function (s) { return s.category === cat; }).forEach(function (svc) {
        var card = el("article", "svc-card reveal");
        card.dataset.cat = cat;
        card.appendChild(el("span", "svc-badge", "متاحة"));
        var icon = el("span", "svc-icon", ICONS[svc.icon] || ICONS.dish);
        card.appendChild(icon);
        card.appendChild(el("h4", "svc-name", svc.name));
        card.appendChild(el("p", "svc-desc", svc.desc));
        card.appendChild(el("span", "svc-price", svc.price ? svc.price : "اطلب عرض السعر"));
        var actions = el("div", "svc-actions");
        var btn = el("button", "svc-order", "اطلب الآن " + ICONS.send);
        btn.type = "button";
        btn.addEventListener("click", function () { openOrder(svc); });
        actions.appendChild(btn);
        card.appendChild(actions);
        grid.appendChild(card);
      });
    });
  }

  /* ---------- order modal ---------- */
  var modal, form, review, done, foot, nextBtn, backBtn;

  function openOrder(svc) {
    state.service = svc;
    state.values = {};
    state.ref = makeRef();
    state.step = 1;
    $("#modalTitle").textContent = svc.name;
    $("#modalCat").textContent = CAT_NAMES[svc.category] || "";
    buildForm();
    showStep(1);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var first = form.querySelector("input,select,textarea");
    if (first) setTimeout(function () { first.focus(); }, 150);
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function buildForm() {
    form.innerHTML = "";
    if (state.service.note) {
      form.appendChild(el("div", "form-note", state.service.note));
    }
    state.service.fields.forEach(function (f) {
      var wrap = el("div", "field");
      wrap.dataset.key = f.key;
      var label = el("label", null, f.label + (f.required ? ' <span class="req">*</span>' : ""));
      label.htmlFor = "f_" + f.key;
      wrap.appendChild(label);
      var input;
      if (f.type === "select") {
        input = el("select");
        input.appendChild(el("option", null, "اختر…")).value = "";
        f.options.forEach(function (o) { input.appendChild(el("option", null, o)).value = o; });
      } else if (f.type === "textarea") {
        input = el("textarea");
      } else {
        input = el("input");
        input.type = f.type;
        if (f.type === "number") { input.min = "0"; input.step = "any"; input.inputMode = "decimal"; }
        if (f.type === "tel") input.inputMode = "tel";
      }
      input.id = "f_" + f.key;
      input.name = f.key;
      if (f.placeholder) input.placeholder = f.placeholder;
      input.addEventListener("input", function () { wrap.classList.remove("invalid"); });
      input.addEventListener("change", function () { wrap.classList.remove("invalid"); });
      wrap.appendChild(input);
      wrap.appendChild(el("span", "err", "يرجى إدخال " + f.label + " بشكل صحيح."));
      form.appendChild(wrap);
    });
  }

  function validate() {
    var ok = true;
    state.service.fields.forEach(function (f) {
      var wrap = form.querySelector('.field[data-key="' + f.key + '"]');
      var input = wrap.querySelector("input,select,textarea");
      var v = input.value.trim();
      var valid = true;
      if (f.required && !v) valid = false;
      else if (v && f.type === "number" && !(Number(v) > 0)) valid = false;
      else if (v && f.type === "tel" && !/^[+0-9][0-9\s-]{6,16}$/.test(v)) valid = false;
      else if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) valid = false;
      if (!valid) { wrap.classList.add("invalid"); ok = false; }
      else if (v) state.values[f.label] = v;
    });
    return ok;
  }

  function buildReview() {
    review.innerHTML = "";
    var box = el("dl", "review-box");
    box.appendChild(row("الخدمة", state.service.name));
    Object.keys(state.values).forEach(function (k) { box.appendChild(row(k, state.values[k])); });
    review.appendChild(box);
    review.appendChild(el("p", "review-ref", "الرقم المرجعي: " + state.ref));
    review.appendChild(el("p", null, '<small style="color:var(--muted)">بالضغط على «إرسال الطلب» ستنتقل إلى واتساب برسالة جاهزة، وأنت من يضغط إرسال هناك.</small>'));
    function row(k, v) {
      var r = el("div", "review-row");
      r.appendChild(el("dt", null, k));
      r.appendChild(el("dd", null, escapeHtml(v)));
      return r;
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function buildMessage() {
    var lines = [
      "السلام عليكم " + state.config.brand + "،",
      "أرغب في تقديم طلب جديد:",
      "",
      "الخدمة: " + state.service.name
    ];
    Object.keys(state.values).forEach(function (k) { lines.push(k + ": " + state.values[k]); });
    lines.push("");
    lines.push("الرقم المرجعي: " + state.ref);
    lines.push("أرجو تأكيد السعر والتوفر وإكمال الطلب. شكراً لكم.");
    return lines.join("\n");
  }

  function showStep(n) {
    state.step = n;
    form.hidden = n !== 1;
    review.hidden = n !== 2;
    done.hidden = n !== 3;
    foot.hidden = n === 3;
    backBtn.hidden = n === 1;
    nextBtn.innerHTML = n === 1 ? "مراجعة الطلب" : ("إرسال الطلب عبر واتساب " + ICONS.send);
    document.querySelectorAll(".prog-dot").forEach(function (d) {
      d.classList.toggle("active", Number(d.dataset.step) <= Math.min(n, 2));
    });
  }

  function submitOrder() {
    state.waUrl = waLink(buildMessage());
    window.open(state.waUrl, "_blank", "noopener");
    showStep(3);
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    modal = $("#orderModal");
    form = $("#orderForm");
    review = $("#orderReview");
    done = $("#orderDone");
    foot = $("#modalFoot");
    nextBtn = $("#nextBtn");
    backBtn = $("#backBtn");

    function applyConfig(cfg) {
      state.config = cfg;
      renderServices();
      $("#workingHours").textContent = cfg.workingHours || "";
      bindWhatsApp();
      observeReveals();
    }

    fetch("config.json").then(function (r) { return r.json(); }).then(function (local) {
      applyConfig(local);
      fetch("https://goodmsabvcvc-eng.github.io/akstore/config.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (remote) {
        if (remote && remote.services && JSON.stringify(remote) !== JSON.stringify(local)) applyConfig(remote);
      }).catch(function () {});
    });

    function bindWhatsApp() {
      var url = waLink(generalMessage());
      $("#contactWhatsApp").onclick = function () { window.open(url, "_blank", "noopener"); };
      $("#waFloat").onclick = function () { window.open(url, "_blank", "noopener"); };
    }

    $("#modalClose").addEventListener("click", closeModal);
    $("#doneClose").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

    nextBtn.addEventListener("click", function () {
      if (state.step === 1) {
        state.values = {};
        if (validate()) { buildReview(); showStep(2); }
      } else if (state.step === 2) {
        submitOrder();
      }
    });
    backBtn.addEventListener("click", function () { if (state.step === 2) showStep(1); });
    $("#reopenWhatsApp").addEventListener("click", function () {
      if (state.waUrl) window.open(state.waUrl, "_blank", "noopener");
    });

    /* header + nav */
    var header = $("#siteHeader");
    window.addEventListener("scroll", function () {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });

    var toggle = $("#menuToggle"), nav = $("#mainNav");
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      toggle.classList.toggle("open");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.classList.remove("open");
      });
    });

    var sections = ["home", "services", "how", "faq", "contact"];
    window.addEventListener("scroll", function () {
      var current = "home";
      sections.forEach(function (id) {
        var s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top < 140) current = id;
      });
      document.querySelectorAll(".nav-link").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
      });
    }, { passive: true });
  });

  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(function (e) { e.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal:not(.visible)").forEach(function (e) { io.observe(e); });
  }
})();
