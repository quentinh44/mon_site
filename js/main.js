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

  /* ---------- Onglets de la fiche exemple ---------- */
  var tabs = document.querySelectorAll(".fiche-tabs [role=tab]");

  var demos = document.querySelector(".demos");

  function selectTab(selected) {
    // L'animation ne joue qu'au changement d'onglet, pas au chargement
    if (demos) demos.classList.add("ready");

    tabs.forEach(function (tab) {
      var isActive = tab === selected;
      var panel = document.getElementById(tab.getAttribute("aria-controls"));

      tab.setAttribute("aria-selected", isActive);
      tab.tabIndex = isActive ? 0 : -1;
      panel.classList.toggle("off", !isActive);
      panel.classList.toggle("on", isActive);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectTab(tab);
    });

    // Navigation clavier avec les flèches gauche / droite
    tab.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;

      var index = Array.prototype.indexOf.call(tabs, tab);
      var step = e.key === "ArrowRight" ? 1 : tabs.length - 1;
      var next = tabs[(index + step) % tabs.length];

      next.focus();
      next.click();
    });
  });

  /* ---------- Envoi du formulaire de contact sans recharger la page ---------- */
  var form = document.querySelector("form");
  var message = document.getElementById("msg");

  if (!form || !window.fetch) return;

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
