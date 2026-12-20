(function () {
  "use strict";

  /* ---------- Ouvre le <details> ciblé par l'ancre (#mentions, #cgv…) ---------- */
  function openDetailsFromHash() {
    var target = document.getElementById(location.hash.slice(1));
    if (target && target.tagName === "DETAILS") {
      target.open = true;
    }
  }

  window.addEventListener("hashchange", openDetailsFromHash);
  openDetailsFromHash();

  /* ---------- Les boutons des deux panneaux présélectionnent le choix du formulaire ---------- */
  document.querySelectorAll("[data-demande]").forEach(function (link) {
    link.addEventListener("click", function () {
      var radio = document.getElementById("d-" + link.getAttribute("data-demande"));
      if (radio) radio.checked = true;
    });
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Téléphone : « Créer » et « Améliorer » en onglets ---------- */
  var tablist = document.querySelector(".offer-tabs");
  if (tablist && window.matchMedia) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("aria-controls")); });
    var small = window.matchMedia("(max-width: 720px)");
    var current = 0;

    var select = function (index, moveFocus) {
      current = index;
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        if (small.matches) panels[i].hidden = !on;
      });
      tablist.setAttribute("data-active", panels[index].id);
      if (moveFocus) tabs[index].focus();
    };

    var applyMode = function () {
      tablist.hidden = !small.matches;
      panels.forEach(function (panel, i) {
        if (small.matches) {
          panel.setAttribute("role", "tabpanel");
          panel.setAttribute("aria-labelledby", tabs[i].id);
          panel.tabIndex = -1;
          panel.hidden = i !== current;
        } else {
          panel.removeAttribute("role");
          panel.removeAttribute("aria-labelledby");
          panel.removeAttribute("tabindex");
          panel.hidden = false;
        }
      });
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i, false); });
      tab.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
          ev.preventDefault();
          select((i + 1) % tabs.length, true);
        } else if (ev.key === "Home") { ev.preventDefault(); select(0, true); }
        else if (ev.key === "End") { ev.preventDefault(); select(tabs.length - 1, true); }
      });
    });

    /* un lien vers #creer ou #ameliorer ouvre le bon onglet avant le défilement */
    var fromHash = function (hash) {
      panels.forEach(function (panel, i) { if ("#" + panel.id === hash) select(i, false); });
    };
    document.querySelectorAll('a[href="#creer"], a[href="#ameliorer"]').forEach(function (link) {
      link.addEventListener("click", function () { fromHash(link.getAttribute("href")); });
    });
    window.addEventListener("hashchange", function () { fromHash(location.hash); });

    fromHash(location.hash);
    applyMode();
    select(current, false);
    if (small.addEventListener) small.addEventListener("change", applyMode);
  }

  /* ---------- Avant / après : le curseur déplace la séparation ---------- */
  document.querySelectorAll(".ba-frame").forEach(function (frame) {
    var range = frame.querySelector(".ba-range");
    if (!range) return;
    var update = function () { frame.style.setProperty("--pos", range.value + "%"); };
    range.addEventListener("input", update);
    update();
  });

  /* ---------- Bandeau de contact en bas d'écran, jusqu'à la partie contact ---------- */
  var quick = document.querySelector(".quick");
  var contact = document.getElementById("contact");
  var hero = document.querySelector(".hero");
  if (quick && contact && hero) {
    var quickForm = quick.querySelector("form");
    var quickInput = quick.querySelector("input");
    var shown = null;

    quick.hidden = false;
    var refresh = function () {
      var pastHero = hero.getBoundingClientRect().bottom < 0;
      var beforeContact = contact.getBoundingClientRect().top > window.innerHeight * 0.85;
      var show = pastHero && beforeContact;
      if (show === shown) return;
      shown = show;
      quick.classList.toggle("is-on", show);
      quick.inert = !show;
      if (!show) quick.setAttribute("aria-hidden", "true"); else quick.removeAttribute("aria-hidden");
    };
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("resize", refresh);
    refresh();

    quickForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var projet = document.getElementById("f-projet");
      var text = quickInput.value.trim();
      if (projet && text) {
        projet.value = projet.value ? projet.value + "\n" + text : text;
      }
      quickInput.value = "";
      contact.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      var nom = document.getElementById("f-nom");
      if (nom) nom.focus({ preventScroll: true });
    });
  }

  /* ---------- Envoi du formulaire de contact sans recharger la page ---------- */
  var form = document.querySelector("#contact form");
  var message = document.getElementById("msg");

  if (!form || !message || !window.fetch) return;

  function showMessage(text, isError) {
    message.className = isError ? "msg err" : "msg";
    message.textContent = text;
    message.hidden = false;
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();

    var button = form.querySelector("button");
    button.disabled = true;
    message.hidden = true;
    message.className = "msg";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (response) {
        if (response.ok) {
          form.reset();
          showMessage("Merci, votre message est bien parti. Je vous réponds sous 48 h.", false);
        } else {
          showMessage("Le message n’a pas pu être envoyé. Réessayez, ou écrivez-moi à [EMAIL].", true);
        }
      })
      .catch(function () {
        showMessage("Le message n’a pas pu être envoyé. Vérifiez votre connexion, ou écrivez-moi à [EMAIL].", true);
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();
