(function () {
  "use strict";
  var PASS_KEY = "ak_admin_pass";
  var config = null;

  function $(s) { return document.querySelector(s); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function getPass() { return sessionStorage.getItem(PASS_KEY) || ""; }

  function showEditor() {
    $("#loginView").hidden = true;
    $("#editorView").hidden = false;
    loadConfig();
  }

  function login() {
    var pass = $("#passInput").value.trim();
    if (!pass) return;
    $("#loginBtn").disabled = true;
    fetch("/api/save-config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pass, check: true })
    }).then(function (r) {
      $("#loginBtn").disabled = false;
      if (r.ok) {
        sessionStorage.setItem(PASS_KEY, pass);
        $("#loginError").hidden = true;
        showEditor();
      } else {
        $("#loginError").hidden = false;
      }
    }).catch(function () {
      $("#loginBtn").disabled = false;
      $("#loginError").hidden = false;
    });
  }

  function loadConfig() {
    fetch("https://goodmsabvcvc-eng.github.io/akstore/config.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : fetch("config.json").then(function (r2) { return r2.json(); }); }).catch(function () {
      return fetch("config.json").then(function (r) { return r.json(); });
    }).then(function (cfg) {
      config = cfg;
      $("#edSlogan").value = cfg.slogan || "";
      $("#edHours").value = cfg.workingHours || "";
      $("#edNetworks").value = collectOptions("network").join("\n");
      $("#edPayMethods").value = collectOptions("pay_method").join("\n");
      buildServices();
    });
  }

  function collectOptions(key) {
    var out = [];
    config.services.forEach(function (s) {
      s.fields.forEach(function (f) {
        if (f.key === key && Array.isArray(f.options)) out = f.options;
      });
    });
    return out;
  }

  function applyOptions(key, lines) {
    config.services.forEach(function (s) {
      s.fields.forEach(function (f) {
        if ((key === "network" && f.key === "network") ||
            (key === "pay" && (f.key === "pay_method" || f.key === "receive_method"))) {
          f.options = lines.slice();
        }
      });
    });
  }

  function linesOf(id) {
    return $(id).value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function buildServices() {
    var box = $("#servicesEditor");
    box.innerHTML = "";
    config.services.forEach(function (s, idx) {
      var det = el("details", "svc-editor");
      var sum = el("summary", null, s.name);
      det.appendChild(sum);

      det.appendChild(el("label", "admin-label", "اسم الخدمة")).htmlFor = "svc_name_" + idx;
      var name = el("input", "admin-input"); name.id = "svc_name_" + idx; name.value = s.name;
      det.appendChild(name);

      det.appendChild(el("label", "admin-label", "وصف الخدمة")).htmlFor = "svc_desc_" + idx;
      var desc = el("textarea", "admin-input admin-textarea"); desc.id = "svc_desc_" + idx; desc.rows = 2; desc.value = s.desc || "";
      det.appendChild(desc);

      det.appendChild(el("label", "admin-label", "السعر")).htmlFor = "svc_price_" + idx;
      var price = el("input", "admin-input"); price.id = "svc_price_" + idx; price.value = s.price || "";
      price.placeholder = "مثال: 25$ — أو اتركه فارغاً";
      det.appendChild(price);

      det.appendChild(el("label", "admin-label", "ملاحظة داخل النموذج (اختياري)")).htmlFor = "svc_note_" + idx;
      var note = el("textarea", "admin-input admin-textarea"); note.id = "svc_note_" + idx; note.rows = 2; note.value = s.note || "";
      det.appendChild(note);

      box.appendChild(det);
    });
  }

  function gather() {
    config.slogan = $("#edSlogan").value.trim();
    config.workingHours = $("#edHours").value.trim();
    applyOptions("network", linesOf("#edNetworks"));
    applyOptions("pay", linesOf("#edPayMethods"));
    config.services.forEach(function (s, idx) {
      s.name = $("#svc_name_" + idx).value.trim() || s.name;
      s.desc = $("#svc_desc_" + idx).value.trim();
      var p = $("#svc_price_" + idx).value.trim();
      s.price = p === "" ? null : p;
      var n = $("#svc_note_" + idx).value.trim();
      if (n) s.note = n; else delete s.note;
    });
  }

  function save() {
    var status = $("#saveStatus");
    gather();
    $("#saveBtn").disabled = true;
    status.textContent = "جارٍ الحفظ…";
    status.className = "admin-status";
    fetch("/api/save-config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: getPass(), config: config })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        $("#saveBtn").disabled = false;
        if (res.ok && res.j.ok) {
          status.textContent = "تم الحفظ — تظهر التعديلات على الموقع خلال دقيقة تقريباً.";
          status.classList.add("ok");
        } else if (res.j.error === "auth") {
          status.textContent = "انتهت الجلسة. سجّل الدخول من جديد.";
          status.classList.add("bad");
          sessionStorage.removeItem(PASS_KEY);
          setTimeout(function () { location.reload(); }, 1500);
        } else {
          status.textContent = "تعذّر الحفظ. حاول مرة أخرى.";
          status.classList.add("bad");
        }
      }).catch(function () {
        $("#saveBtn").disabled = false;
        status.textContent = "تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.";
        status.classList.add("bad");
      });
  }

  $("#loginBtn").addEventListener("click", login);
  $("#passInput").addEventListener("keydown", function (e) { if (e.key === "Enter") login(); });
  $("#saveBtn").addEventListener("click", save);
  $("#logoutBtn").addEventListener("click", function () {
    sessionStorage.removeItem(PASS_KEY);
    location.reload();
  });

  if (getPass()) showEditor();
})();
