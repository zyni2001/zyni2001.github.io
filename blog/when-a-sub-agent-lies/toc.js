// Highlights the table-of-contents entry for the section being read.
// The links themselves are plain #anchors and work without this script.
(function () {
  function initToc(root) {
    root = root || document;
    var links = Array.prototype.slice.call(root.querySelectorAll(".toc a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
    var visible = new Set();
    var clicked = null;
    links.forEach(function (a, i) { a.addEventListener("click", function () { clicked = i; setTimeout(update, 50); }); });
    function update() {
      var current = null;
      for (var i = 0; i < targets.length; i++) {
        var t = targets[i];
        if (t && t.getBoundingClientRect().top < window.innerHeight * 0.35) current = i;
      }
      // Near the end of the page the last sections cannot scroll up to the reading line;
      // keep the one the reader clicked while it is on screen.
      if (clicked !== null) {
        var r = targets[clicked] && targets[clicked].getBoundingClientRect();
        if (r && r.top > -40 && r.top < window.innerHeight) { if (current === null || clicked > current) current = clicked; }
        else clicked = null;
      }
      links.forEach(function (a, i) {
        if (i === current) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
      update();
    }, { rootMargin: "0px 0px -50% 0px" });
    targets.forEach(function (t) { if (t) io.observe(t); });
    window.addEventListener("scroll", update, { passive: true });
    update();
  }
  window.initToc = initToc;
  if (document.readyState !== "loading") initToc(); else document.addEventListener("DOMContentLoaded", function () { initToc(); });
})();
