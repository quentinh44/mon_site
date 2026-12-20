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

  /* ---------- Envoi du formulaire de contact sans recharger la page ---------- */
  var form = document.querySelector("form");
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
