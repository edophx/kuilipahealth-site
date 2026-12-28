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
})();
