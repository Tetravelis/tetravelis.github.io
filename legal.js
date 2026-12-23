(function () {
  "use strict";

  var doc = window.TETRAVELIS_DOC;
  if (!doc) return;

  var STORAGE_KEY = "tv_lang";
  var tocList = document.getElementById("toc");
  var tocHeading = document.getElementById("toc-heading");
  var contentEl = document.getElementById("doc-content");
  var titleEl = document.getElementById("doc-title");
  var identityEl = document.getElementById("doc-identity-label");
  var updatedEl = document.getElementById("doc-updated");
  var relatedLinkEl = document.getElementById("doc-related-link");
  var footerDisclaimerEl = document.getElementById("footer-disclaimer");
  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".lang-switch button[data-lang]"));

  var observer = null;
  var currentLang = "en";
  var activeId = null;

  function setActiveLink(id) {
    if (!tocList || !id || id === activeId) return;
    activeId = id;
    var links = tocList.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      var isMatch = links[i].getAttribute("href") === "#" + id;
      links[i].classList.toggle("active", isMatch);
      if (isMatch) {
        links[i].setAttribute("aria-current", "true");
      } else {
        links[i].removeAttribute("aria-current");
      }
    }
  }

  function observeSections() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    var sections = contentEl ? contentEl.querySelectorAll("section[id]") : [];
    if (!sections.length) return;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        function (entries) {
          var visible = [];
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) visible.push(entries[i]);
          }
          if (visible.length) {
            visible.sort(function (a, b) {
              return a.boundingClientRect.top - b.boundingClientRect.top;
            });
            setActiveLink(visible[0].target.id);
          }
        },
        { rootMargin: "-14% 0px -68% 0px", threshold: 0 }
      );
      for (var j = 0; j < sections.length; j++) {
        observer.observe(sections[j]);
      }
    }

    if (!activeId) {
      setActiveLink(sections[0].id);
    }
  }

  function renderButtons(lang) {
    for (var i = 0; i < langButtons.length; i++) {
      var btn = langButtons[i];
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    }
  }

  function applyLang(lang, updateUrl) {
    var data = doc[lang] || doc.en;
    if (!data) return;

    currentLang = lang;
    activeId = null;
    document.documentElement.lang = lang;
    document.title = data.pageTitle;

    if (titleEl) titleEl.textContent = data.title;
    if (identityEl && data.identityLabel) identityEl.textContent = data.identityLabel;
    if (updatedEl) updatedEl.textContent = data.updated;
    if (tocHeading) tocHeading.textContent = data.tocLabel;
    if (relatedLinkEl && data.relatedLabel) relatedLinkEl.textContent = data.relatedLabel;
    if (footerDisclaimerEl && data.footerDisclaimer) {
      footerDisclaimerEl.textContent = data.footerDisclaimer;
    }

    if (tocList) {
      tocList.innerHTML = data.sections
        .map(function (s) {
          return '<li><a href="#' + s.id + '">' + s.title + "</a></li>";
        })
        .join("");
    }

    if (contentEl) {
      contentEl.innerHTML =
        '<p class="doc-lead">' +
        data.lead +
        "</p>" +
        data.sections
          .map(function (s) {
            return '<section class="doc-section" id="' + s.id + '"><h2>' + s.title + "</h2>" + s.html + "</section>";
          })
          .join("");
    }

    renderButtons(lang);
    observeSections();

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (e) {}
    }
  }

  function resolveInitialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q && doc[q]) return q;
    } catch (e) {}
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && doc[stored]) return stored;
    } catch (e) {}
    return "en";
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!contentEl) return;
      var nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        var sections = contentEl.querySelectorAll("section[id]");
        if (sections.length) setActiveLink(sections[sections.length - 1].id);
      }
    },
    { passive: true }
  );

  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener("click", function () {
      var next = this.getAttribute("data-lang");
      if (!next || !doc[next] || next === currentLang) return;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      applyLang(next, true);
    });
  }

  var initial = resolveInitialLang();
  if (initial === "en") {
    currentLang = "en";
    renderButtons("en");
    observeSections();
  } else {
    applyLang(initial, false);
  }

  if (window.location.hash) {
    var target = null;
    try {
      target = document.querySelector(window.location.hash);
    } catch (e) {}
    if (target) {
      setActiveLink(target.id);
      target.scrollIntoView();
    }
  }
})();
