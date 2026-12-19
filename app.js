// ¿En qué te afecta? — lógica de la web
// Enlaces de las redes y correo de contacto
const REDES = {
  instagram: "https://www.instagram.com/enqueteafecta.tv/",
  tiktok: "https://www.tiktok.com/@enqueteafecta.tv",
  youtube: "https://www.youtube.com/@enqueteafecta",
  facebook: "https://www.facebook.com/profile.php?id=61597263609008",
  correo: "mailto:convenios.enqueteafecta@gmail.com",
};

const CASOS = [
  ["votas", "Voy a votar"],
  ["casa", "Vivo de alquiler"],
  ["trabajo", "Trabajo por cuenta ajena"],
  ["coche", "Tengo coche"],
  ["hijos", "Tengo hijos"],
  ["bulos", "Me llegan bulos"],
];

const V = window.VIDEOS || [];

// ★ fondo de la página: "" (beige liso) o a, b, c, d, e (ver fondos.css). Se puede probar con ?fondo=a
const FONDO = new URLSearchParams(location.search).get("fondo") ?? "";
// ★ estilo de los botones de tu caso (elegido: 7, tira de periódico inclinada): "" o 1–9 (ver chips.css). Se puede probar con ?chips=3
const CHIPS = new URLSearchParams(location.search).get("chips") ?? "7";
if (CHIPS) document.body.classList.add("chips-" + CHIPS);
if (FONDO) { document.body.classList.add("fondo-" + FONDO); pintarFondo(document.getElementById("capa-fondo"), FONDO); }
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// enlaces de redes
document.querySelectorAll("[data-red]").forEach((a) => (a.href = REDES[a.dataset.red]));

// fecha de la cabecera = la del último vídeo
if (V[0]) {
  const f = new Date(V[0].iso + "T12:00:00");
  $("#cab-fecha").textContent = f.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }).toUpperCase();
}

function carta(v) {
  return `<button class="carta" data-id="${v.id}" type="button">
    <img src="${v.img}" alt="" loading="eager">
    <div class="tit">${esc(v.titulo)}</div>
  </button>`;
}

// abanico de la portada
$("#abanico").innerHTML = V.slice(0, 3)
  .map((v) => `<a href="#" data-id="${v.id}"><img src="${v.img}" alt="${esc(v.titulo)}"></a>`)
  .join("");

// cinta
const frases = ["Te lo cuento en un minuto", "¿Y en qué te afecta?", "Sin bandos", "Con fuentes"];
$("#cinta").innerHTML = Array(6).fill(frases).flat().map((t, i) => `<span class="${i % 2 ? "i" : ""}">${t}</span><span class="sep">■</span>`).join("");

// lo último
$("#carrusel").innerHTML = V.slice(0, 10).map(carta).join("");

// tu caso + archivo
let filtro = new URLSearchParams(location.search).get("caso");
// «Todas las noticias»: al principio solo 2 filas; «Ver más» añade 2 filas más
const columnas = () => getComputedStyle($("#rejilla")).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
const FILAS = 2;
let filas = FILAS;
let visibles = 12;
$("#chips").innerHTML = CASOS.map(([k, t]) => `<button class="chip" data-caso="${k}" aria-pressed="${k === filtro}"><b>${t}</b></button>`).join("");
$("#chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  filtro = filtro === b.dataset.caso ? null : b.dataset.caso;
  document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.caso === filtro));
  filas = FILAS;
  pintarArchivo();
  $("#archivo").scrollIntoView();
});
function pintarArchivo() {
  visibles = columnas() * filas;
  const lista = filtro ? V.filter((v) => v.casos.includes(filtro)) : V;
  const nombre = filtro ? CASOS.find((c) => c[0] === filtro)[1] : null;
  $("#archivo-tit").innerHTML = nombre ? `Si <mark>${nombre.toLowerCase()}</mark>` : "Todas las <mark>noticias</mark>";
  $("#contador").textContent = `${lista.length} vídeos`;
  $("#rejilla").innerHTML = lista.length
    ? lista.slice(0, visibles).map(carta).join("")
    : `<p class="vacio">Todavía no hay vídeos de este caso.</p>`;
  $("#mas").hidden = lista.length <= visibles;
}
$("#mas").addEventListener("click", () => { filas += FILAS; pintarArchivo(); });
let anchoAntes = innerWidth;
addEventListener("resize", () => { if (innerWidth !== anchoAntes) { anchoAntes = innerWidth; pintarArchivo(); } });
pintarArchivo();

// ficha de cada noticia
const ficha = $("#ficha");
document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-id]");
  if (!c) return;
  e.preventDefault();
  const v = V.find((x) => x.id === c.dataset.id);
  if (!v) return;
  $("#ficha-img").src = v.img;
  $("#ficha-fecha").textContent = v.fecha;
  $("#ficha-tipo").textContent = v.tipo === "duda" ? "Duda" : "Noticia";
  $("#ficha-tit").textContent = v.titulo;
  $("#ficha-texto").innerHTML = v.texto.split(/\n\s*\n/).map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
  $("#ficha-fuentes").textContent = v.fuentes;
  $("#ficha-tags").textContent = v.tags.join(" ");
  $("#ficha-enlace").href = v.enlace || REDES.instagram;
  ficha.showModal();
  ficha.querySelector(".ficha-hoja").scrollTop = 0;
});
$("#cerrar").addEventListener("click", () => ficha.close());
ficha.addEventListener("click", (e) => { if (e.target === ficha) ficha.close(); });

// correo del domingo: se guarda en la lista «Resumen del domingo» de Brevo (brevo.js)
$("#correo").hidden = $("#ir-correo").hidden = !seVen;
conectarBrevo($("#form-correo"), FORMULARIO.domingo, $("#correo-msg"));
