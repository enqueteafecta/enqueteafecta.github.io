// Menú desplegable en el móvil. En el ordenador no hace nada: el botón no se ve (estilo.css).
(() => {
  const barra = document.querySelector(".barra"), nav = barra && barra.querySelector("nav");
  if (!nav) return;
  nav.id = "menu";
  const b = document.createElement("button");
  b.type = "button"; b.className = "btn-menu"; b.setAttribute("aria-controls", "menu");
  const abrir = (si) => { barra.classList.toggle("abierta", si); b.setAttribute("aria-expanded", si); b.innerHTML = `<i aria-hidden="true">${si ? "✕" : "☰"}</i> ${si ? "Cerrar" : "Menú"}`; };
  abrir(false);
  const seguir = barra.querySelector(":scope > .btn"); // «Síguenos» pasa dentro del menú en el móvil
  if (seguir) { const c = seguir.cloneNode(true); c.className = "solo-movil"; nav.append(c); }
  nav.before(b); barra.classList.add("con-menu");
  b.addEventListener("click", () => abrir(b.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) abrir(false); });
  document.addEventListener("click", (e) => { if (!barra.contains(e.target)) abrir(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && b.getAttribute("aria-expanded") === "true") { abrir(false); b.focus(); } });
})();
