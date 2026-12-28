(function () {
  var year = document.getElementById("yr");
  if (year) year.textContent = String(new Date().getFullYear());

  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("mainnav");
  function setMenu(open) {
    if (!btn || !nav) return;
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (btn && nav) {
    btn.addEventListener("click", function () {
      setMenu(btn.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") setMenu(false);
    });
  }

  var aliases = { faq: "questions", team: "founders", expect: "questions" };
  function mapHash() {
    var id = (location.hash || "").replace(/^#/, "");
    var target = aliases[id];
    if (!target) return;
    var el = document.getElementById(target);
    if (el) el.scrollIntoView();
  }
  mapHash();
  window.addEventListener("hashchange", mapHash);

  var successMessage = "Thank you! Please check your inbox to confirm your email.";
  var errorMessage = "Something went wrong. Please try again, or email hello@kuilipahealth.com.";

  function setStatus(el, text, kind) {
    if (!el) return;
    el.textContent = text || "";
    el.classList.toggle("is-error", kind === "error");
    el.classList.toggle("is-success", kind === "success");
  }

  document.querySelectorAll("form.klh-kit-form").forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var status = form.parentElement.querySelector(".form-status");
      var input = form.querySelector('input[name="email_address"]');
      var button = form.querySelector('button[type="submit"]');
      var email = (input && input.value || "").trim();
      if (!email || (input && !input.checkValidity())) {
        setStatus(status, "Please enter a valid email address.", "error");
        if (input) input.focus();
        return;
      }
      setStatus(status, "Sending…", "");
      if (button) button.disabled = true;
      var body = new FormData();
      body.append("email_address", email);
      fetch(form.action, {
        method: "POST",
        body: body,
        headers: { Accept: "application/json" }
      }).then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        }).catch(function () {
          return { ok: res.ok, data: null };
        });
      }).then(function (result) {
        var data = result.data || {};
        if (result.ok && (data.status === "success" || data.status === "quarantined")) {
          setStatus(status, successMessage, "success");
          form.reset();
          return;
        }
        var messages = data.errors && data.errors.messages;
        var text = Array.isArray(messages) && messages.length ? messages.join(" ") : errorMessage;
        setStatus(status, text, "error");
      }).catch(function () {
        setStatus(status, errorMessage, "error");
      }).then(function () {
        if (button) button.disabled = false;
      });
    });
  });
})();
