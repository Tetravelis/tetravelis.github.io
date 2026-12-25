(function () {
  "use strict";

  var STORAGE_KEY = "tv_lang";

  var SHARED_I18N = {
    en: {
      "nav.home": "Home",
      "nav.status": "Status",
      "nav.privacy": "Privacy",
      "nav.terms": "Terms",
      "nav.github": "GitHub",
      "nav.discord": "Discord",
      "footer.status": "Status",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.support": "Discord Support",
      "footer.disclaimer": "Not affiliated with or endorsed by Discord Inc.",
      "doc.tocLabel": "Course",
      "doc.backToTop": "Back to top",
      "doc.supportLink": "Support Server",
      "doc.tabPrivacy": "Privacy Policy",
      "doc.tabTerms": "Terms of Service"
    },
    ru: {
      "nav.home": "Главная",
      "nav.status": "Статус",
      "nav.privacy": "Приватность",
      "nav.terms": "Условия",
      "nav.github": "GitHub",
      "nav.discord": "Discord",
      "footer.status": "Статус",
      "footer.privacy": "Политика конфиденциальности",
      "footer.terms": "Условия использования",
      "footer.support": "Поддержка в Discord",
      "footer.disclaimer": "Проект не связан с Discord Inc. и не одобрен ею.",
      "doc.tocLabel": "Оглавление",
      "doc.backToTop": "Наверх",
      "doc.supportLink": "Сервер поддержки",
      "doc.tabPrivacy": "Политика конфиденциальности",
      "doc.tabTerms": "Условия использования"
    }
  };

  var currentLang = "en";
  var observer = null;
  var activeId = null;

  function resolveInitialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "ru") return q;
    } catch (e) {}
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "ru") return stored;
    } catch (e) {}
    return "en";
  }

  function dictFor(lang) {
    var base = SHARED_I18N[lang] || SHARED_I18N.en;
    var page = (window.TETRAVELIS_I18N && window.TETRAVELIS_I18N[lang]) || {};
    var out = {};
    var k;
    for (k in base) out[k] = base[k];
    for (k in page) out[k] = page[k];
    return out;
  }

  function applyTranslations(lang) {
    var dict = dictFor(lang);
    document.documentElement.lang = lang;

    if (dict["meta.title"]) {
      document.title = dict["meta.title"];
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var hkey = htmlNodes[j].getAttribute("data-i18n-html");
      if (dict[hkey] !== undefined) {
        htmlNodes[j].innerHTML = dict[hkey];
      }
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var m = 0; m < altNodes.length; m++) {
      var akey = altNodes[m].getAttribute("data-i18n-alt");
      if (dict[akey] !== undefined) {
        altNodes[m].setAttribute("alt", dict[akey]);
      }
    }

    var btns = document.querySelectorAll(".lang-switch button[data-lang]");
    for (var b = 0; b < btns.length; b++) {
      btns[b].setAttribute("aria-pressed", String(btns[b].getAttribute("data-lang") === lang));
    }
  }

  function setActiveToc(id) {
    if (!id || id === activeId) return;
    activeId = id;
    var links = document.querySelectorAll(".compass-list a");
    for (var i = 0; i < links.length; i++) {
      var match = links[i].getAttribute("href") === "#" + id;
      links[i].classList.toggle("active", match);
      if (match) {
        links[i].setAttribute("aria-current", "true");
      } else {
        links[i].removeAttribute("aria-current");
      }
    }
  }

  function observeDocSections() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    var contentEl = document.getElementById("doc-content");
    if (!contentEl) return;
    var sections = contentEl.querySelectorAll("section[id]");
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
            setActiveToc(visible[0].target.id);
          }
        },
        { rootMargin: "-14% 0px -68% 0px", threshold: 0 }
      );
      for (var j = 0; j < sections.length; j++) {
        observer.observe(sections[j]);
      }
    }

    if (!activeId) setActiveToc(sections[0].id);
  }

  function applyLegalDoc(lang, skipDomRewrite) {
    var doc = window.TETRAVELIS_DOC;
    if (!doc) return;
    var data = doc[lang] || doc.en;
    if (!data) return;

    activeId = null;
    document.title = data.pageTitle;

    if (!skipDomRewrite) {
      var titleEl = document.getElementById("doc-title");
      var updatedEl = document.getElementById("doc-updated");
      var identityEl = document.getElementById("doc-identity-label");
      var glanceEl = document.getElementById("glance-grid");
      var contentEl = document.getElementById("doc-content");

      if (titleEl) titleEl.textContent = data.title;
      if (updatedEl) updatedEl.textContent = data.updated;
      if (identityEl && data.identityLabel) identityEl.textContent = data.identityLabel;

      if (glanceEl && Array.isArray(data.glance)) {
        glanceEl.innerHTML = data.glance
          .map(function (g) {
            return (
              '<div class="glance-tile"><div class="glance-label">' +
              g.label +
              '</div><div class="glance-val">' +
              g.val +
              "</div></div>"
            );
          })
          .join("");
      }

      var tocHtml = data.sections
        .map(function (s) {
          return '<li><a href="#' + s.id + '">' + s.title + "</a></li>";
        })
        .join("");

      var tocLists = document.querySelectorAll(".compass-list");
      for (var i = 0; i < tocLists.length; i++) {
        tocLists[i].innerHTML = tocHtml;
      }

      if (contentEl) {
        contentEl.innerHTML =
          '<p class="doc-lead">' +
          data.lead +
          "</p>" +
          data.sections
            .map(function (s) {
              return (
                '<section class="doc-section" id="' +
                s.id +
                '"><h2>' +
                s.title +
                "</h2>" +
                s.html +
                "</section>"
              );
            })
            .join("");
      }
    }

    observeDocSections();
  }

  function setLang(next, updateUrl) {
    if (next !== "en" && next !== "ru") return;
    currentLang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {}

    applyTranslations(next);
    if (window.TETRAVELIS_DOC) {
      applyLegalDoc(next, false);
    }

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", next);
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (e) {}
    }

    window.dispatchEvent(new CustomEvent("tv:langchange", { detail: { lang: next } }));
  }

  window.TetravelisLang = {
    get: function () {
      return currentLang;
    },
    set: function (lang) {
      setLang(lang, true);
    }
  };

  var langButtons = document.querySelectorAll(".lang-switch button[data-lang]");
  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener("click", function () {
      var targetLang = this.getAttribute("data-lang");
      if (targetLang && targetLang !== currentLang) {
        setLang(targetLang, true);
      }
    });
  }

  // Close mobile TOC drawer after selecting a section link
  document.addEventListener("click", function (ev) {
    var link = ev.target && ev.target.closest ? ev.target.closest(".toc-drawer a") : null;
    if (link) {
      var drawer = link.closest(".toc-drawer");
      if (drawer) drawer.open = false;
    }
  });

  window.addEventListener(
    "scroll",
    function () {
      var contentEl = document.getElementById("doc-content");
      if (!contentEl) return;
      var nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        var sections = contentEl.querySelectorAll("section[id]");
        if (sections.length) setActiveToc(sections[sections.length - 1].id);
      }
    },
    { passive: true }
  );

  currentLang = resolveInitialLang();
  applyTranslations(currentLang);
  if (window.TETRAVELIS_DOC) {
    applyLegalDoc(currentLang, currentLang === "en");
  }

  if (window.location.hash) {
    var hashEl = null;
    try {
      hashEl = document.querySelector(window.location.hash);
    } catch (e) {}
    if (hashEl) {
      setActiveToc(hashEl.id);
      hashEl.scrollIntoView();
    }
  }

  // Smooth sequenced inline readout for footer icons (zero layout shift, no rapid flickering)
  (function initShoreReadout() {
    var nav = document.querySelector(".shore-links");
    if (!nav || !nav.parentNode) return;
    var links = nav.querySelectorAll("a");
    if (!links.length) return;

    var row = document.createElement("div");
    row.className = "shore-row";
    nav.parentNode.insertBefore(row, nav);
    row.appendChild(nav);

    var readout = document.createElement("div");
    readout.className = "shore-readout";
    readout.setAttribute("aria-live", "polite");
    var dash = document.createElement("span");
    dash.className = "shore-readout-dash";
    var textEl = document.createElement("em");
    textEl.className = "shore-readout-text";
    readout.appendChild(dash);
    readout.appendChild(textEl);
    row.appendChild(readout);

    var currentEl = null;
    var pendingEl = null;
    var phase = "idle"; // idle | entering | shown | exiting
    var timer = null;
    var intentTimer = null;

    var ENTER_MS = 220;
    var EXIT_MS = 165;
    var INTENT_MS = 45;

    function getMeta(el) {
      var span = el.querySelector("span");
      var label = span ? span.textContent.trim() : (el.getAttribute("aria-label") || "");
      var ic = el.style.getPropertyValue("--ic").trim() || "#32e2cd";
      return { label: label, color: ic };
    }

    function setVisualActive(el) {
      for (var i = 0; i < links.length; i++) {
        if (links[i] === el) {
          links[i].setAttribute("data-active", "true");
        } else {
          links[i].removeAttribute("data-active");
        }
      }
      if (el) {
        nav.setAttribute("data-has-active", "true");
      } else {
        nav.removeAttribute("data-has-active");
      }
    }

    function startEnter(el) {
      currentEl = el;
      var meta = getMeta(el);
      readout.style.setProperty("--ic", meta.color);
      textEl.textContent = meta.label;
      readout.className = "shore-readout";
      void readout.offsetWidth;
      phase = "entering";
      readout.className = "shore-readout is-entering";
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (pendingEl === currentEl) {
          phase = "shown";
          readout.className = "shore-readout is-shown";
        } else {
          startExit();
        }
      }, ENTER_MS);
    }

    function startExit() {
      if (phase === "idle" || phase === "exiting") return;
      phase = "exiting";
      readout.className = "shore-readout is-exiting";
      clearTimeout(timer);
      timer = setTimeout(function () {
        currentEl = null;
        if (pendingEl) {
          startEnter(pendingEl);
        } else {
          phase = "idle";
          readout.className = "shore-readout";
          textEl.textContent = "";
        }
      }, EXIT_MS);
    }

    function scheduleShow(el) {
      pendingEl = el;
      setVisualActive(el);
      clearTimeout(intentTimer);
      if (phase === "idle") {
        intentTimer = setTimeout(function () {
          if (pendingEl === el && phase === "idle") {
            startEnter(el);
          }
        }, INTENT_MS);
      } else if (phase === "shown" && currentEl !== el) {
        startExit();
      }
      // If entering or exiting, wait cleanly for current animation to finish, then show latest pendingEl
    }

    function scheduleHide() {
      pendingEl = null;
      setVisualActive(null);
      clearTimeout(intentTimer);
      if (phase === "shown") {
        startExit();
      }
    }

    for (var i = 0; i < links.length; i++) {
      (function (a) {
        a.addEventListener("pointerenter", function () {
          scheduleShow(a);
        });
        a.addEventListener("focus", function () {
          scheduleShow(a);
        });
      })(links[i]);
    }

    nav.addEventListener("pointerleave", scheduleHide);
    nav.addEventListener("focusout", function (ev) {
      if (!nav.contains(ev.relatedTarget)) {
        scheduleHide();
      }
    });
  })();
})();
