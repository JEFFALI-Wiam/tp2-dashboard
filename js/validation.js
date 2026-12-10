function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

function verifierNom(champ) {
  const message = champ.value.trim().length >= 2
    ? ""
    : "Le nom doit contenir au moins 2 caractères";
  return verifier(champ, message);
}

function verifierEmail(champ) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const message = regex.test(champ.value) ? "" : "Adresse e-mail invalide";
  return verifier(champ, message);
}

function verifierMotDePasse(champ) {
  const valide = champ.value.length >= 8 && /\d/.test(champ.value);
  const message = valide ? "" : "8 caractères minimum, dont un chiffre";
  return verifier(champ, message);
}

function verifierConfirmation(champ, motDePasse) {
  const message = champ.value === motDePasse.value && champ.value !== ""
    ? ""
    : "Les mots de passe ne correspondent pas";
  return verifier(champ, message);
}

const formConnexion = document.querySelector("#connexion");

if (formConnexion) {
  formConnexion.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.querySelector("#email");
    const mdp = document.querySelector("#mdp");

    const emailOk = verifierEmail(email);
    const mdpOk = verifier(mdp, mdp.value === "" ? "Le mot de passe est obligatoire" : "");

    if (emailOk && mdpOk) {
      window.location.href = "dashboard.html";
    }
  });
}

const formInscription = document.querySelector("#inscription");

if (formInscription) {
  formInscription.addEventListener("submit", function (e) {
    e.preventDefault();

    const nom = document.querySelector("#nom");
    const email = document.querySelector("#email");
    const mdp = document.querySelector("#mdp");
    const confirmation = document.querySelector("#confirmation");

    const nomOk = verifierNom(nom);
    const emailOk = verifierEmail(email);
    const mdpOk = verifierMotDePasse(mdp);
    const confirmationOk = verifierConfirmation(confirmation, mdp);

    if (nomOk && emailOk && mdpOk && confirmationOk) {
      window.location.href = "dashboard.html";
    }
  });
}