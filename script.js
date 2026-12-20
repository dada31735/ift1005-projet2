// <!-- Fait par : Dumitru Gliga (20364289) et Pascal Brunet (20365645) -->
const bouton = document.getElementById("verifier");
const message = document.getElementById("message");

bouton.addEventListener("click", verifier);

function verifier() {
  const n = Number(document.getElementById("nombre").value);

  if (n < 1) {
    message.textContent = "Entrez un nombre d'au moins 1.";
  } else if (n > 8) {
    message.textContent = "Pour plus de 8, appelez-nous.";
  } else {
    message.textContent = "Demande pour " + n + " : prête à envoyer.";
  }
}