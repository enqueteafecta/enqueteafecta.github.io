// Manda los cuadros de correo («No encuentro mi trabajo» y resumen del domingo) a su lista de Brevo.
// ★ PUBLICO: false = los cuadros solo se ven en este ordenador. Antes de poner true, seguir _revisar/ACTIVAR_AVISOS.txt.
const PUBLICO = true;
const seVen = PUBLICO || location.hostname === "localhost";
// todo lo del resumen del domingo (cuadros y «La semana en 2 minutos» del menú) sale o se esconde a la vez
document.querySelectorAll("[data-domingo]").forEach((e) => { e.hidden = !seVen; });
// ★ GUIAS: false = «Guías» no sale en el menú ni en «Estoy de baja», salvo en este ordenador. Ponerlo en true solo con los pasos de _revisar/REGALAR_GUIA.txt hechos.
const GUIAS = true;
document.querySelectorAll("[data-guias]").forEach((e) => { e.hidden = !(GUIAS || location.hostname === "localhost"); });
const FORMULARIO = {
  // «No encuentro mi trabajo» (lista «Trabajos que faltan»): Brevo avisa al correo de convenios
  trabajos: "https://3fc13666.sibforms.com/serve/MUIFAD09swrYmp0OHhaZ_SRhqe9RTfUgQymW_W_X7F8-2cfiEcl7IMIcOXLCqSM7cxlhxGDAMcnzTS88kIWR1JK5QRVY4J25PzMVBO-oRbtRsj9sBq7Wjz8xyCcmgOQOUZLFPImfETG8oGtu2MVPVz9oC0itX0sK6C3GP5yG7dY1W4cAem4jIzkPNLtWSwe2E8e2QZu2RNcnRRBw_g==",
  // Guía y resumen apuntan a la misma lista, pero cada uno manda su propio correo: plantilla 6 (guía) y 8 (resumen)
  domingo: "https://3fc13666.sibforms.com/serve/MUIFAHqUH2TmrHGmaijbOlFpue4tP64rE0Fx6i_fMONpbyLqI8ontlxXLMOG-J-86rU7fcnABjYurkB1rwU4ZZjpO3PIltzEKS-6q1lZXaIf4sbm35i8MD2xeLFjMtbLz-1rz9Ltg7Unpz9z6FOH8nIKkIwAxsGxGNdVUoinXcGAfU5p00mDO5PSxNzqKbbvAsIU0cgXdYXPK_Lxyg==",
  guia: "https://3fc13666.sibforms.com/serve/MUIFANiSBx4bnqfMr_KEqXJInNKBu1zsEZyitgoiBbZMoNCgNrcFVYMaguODutx9FrDpWkYHjcPWrW6YE1ATBJiJ_7PKiNdlqQGKvG91skad9c8HQjjgBic-0etwptA7FakrtLHijyXJcwiScLOl-eqv8BpsKsw24lL2-dee7ARCzX2GzGzPVqL2vz5iYbGv41YgMCSrdPt_hKWd3g==",
};
// Manda unos campos a un formulario de Brevo. Falla (throw) si no llega.
async function mandarBrevo(url, campos) {
  const d = new FormData();
  for (const [k, v] of Object.entries({ ...campos, email_address_check: "", locale: "es", html_type: "simple" })) d.set(k, v); // los tres últimos los pide Brevo
  const r = await fetch(url + "?isAjax=1", { method: "POST", body: d });
  if (!r.ok || !(await r.json()).success) throw 0;
}
// f: formulario (con el campo «email») · url: de FORMULARIO · msg: dónde se escribe el aviso · masDatos: función con los demás campos de Brevo
function conectarBrevo(f, url, msg, masDatos = () => ({})) {
  const boton = f.querySelector("button"), texto = boton.textContent;
  const listo = () => { boton.disabled = false; boton.textContent = texto; };
  f.addEventListener("input", listo); // si corrige algo, puede volver a mandarlo
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const campos = { EMAIL: f.email.value.trim(), ...masDatos() };
    boton.disabled = true; boton.textContent = "Un momento…"; msg.classList.remove("hecho");
    try {
      await mandarBrevo(url, campos);
      // Brevo contesta «bien» aunque el correo esté mal escrito: por eso se pide que lo mire
      msg.innerHTML = "<b>Ya está enviado. Ahora te falta un paso:</b> abre tu correo y pulsa el botón del mensaje que te llega. " + (f.id === "form-guia" ? "Se llama «Tu guía gratis». Al pulsarlo se abre tu guía." : "Si no lo pulsas, no te apuntamos.") + "<br>¿No llega? Mira en spam, o comprueba aquí que has escrito bien tu correo.";
      msg.classList.add("hecho"); boton.textContent = "Enviado ✓"; // apagado: que no se mande varias veces
    } catch { msg.textContent = "No ha funcionado. Prueba otra vez dentro de un rato."; listo(); }
  });
}
