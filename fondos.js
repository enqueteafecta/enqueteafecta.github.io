// Rellena la capa del fondo (hace falta para los fondos A, E, H, I, J y K).
function pintarFondo(capa, tipo) {
  const V = window.VIDEOS || [];
  if (tipo === "a" || tipo === "h" || tipo === "i") {
    let html = "";
    for (let r = 0; r < 3; r++)
      V.forEach((v) => {
        html += `<h6>${v.titulo}</h6>` + v.texto.split(/\n\s*\n/).map((p) => `<p>${p}</p>`).join("");
      });
    capa.innerHTML = html;
  } else if (tipo === "j" || tipo === "k") {
    // como A, pero con chispas: titulares subrayados en naranja, fotos grises de trama y tiras rasgadas
    const cada = tipo === "k" ? 2 : 3;
    let html = "", n = 0;
    for (let r = 0; r < 3; r++)
      V.forEach((v) => {
        n++;
        html += `<h6 class="${n % cada === 0 ? "nar" : ""}">${v.titulo}</h6>`;
        if (n % 4 === 1) html += '<div class="foto"></div>';
        html += v.texto.split(/\n\s*\n/).map((p, i) => {
          if (n % 5 === 2 && i === 0) p = p.replace(/(\S+ \S+ \S+)/, '<b class="n">$1</b>');
          return `<p>${p}</p>`;
        }).join("");
        if (n % (tipo === "k" ? 3 : 5) === 0) html += `<div class="tira ${n % 2 ? "gris" : ""}"></div>`;
      });
    capa.innerHTML = html;
  } else if (tipo === "l") {
    // como A, pero en 2 de cada 3 titulares se subrayan en naranja SOLO las palabras importantes
    // (un número, un nombre propio o, si no hay, la palabra más larga), pegado a las letras
    const VACIAS = /^(el|la|los|las|un|una|y|o|de|del|que|qué|por|para|con|sin|en|a|al|se|su|tu|te|ya|es|lo|le|más|cómo|cuándo|quién|ahora|última|hora)$/i;
    const subrayar = (t) => {
      const pal = t.split(/(\s+)/);
      const limpia = (w) => w.replace(/[¿?¡!«»:,.…()"]/g, "");
      const cand = pal.map((w, i) => ({ w, i, l: limpia(w) })).filter((x) => x.l.length > 2 && !VACIAS.test(x.l));
      let elegidas = cand.filter((x) => /\d/.test(x.l) || (x.i > 0 && /^[A-ZÁÉÍÓÚÑ]/.test(x.l)));
      if (!elegidas.length) elegidas = [...cand].sort((a, b) => b.l.length - a.l.length).slice(0, 1);
      elegidas.slice(0, 2).forEach((x) => (pal[x.i] = pal[x.i].replace(x.l, `<span class="sub">${x.l}</span>`)));
      return pal.join("");
    };
    let html = "", n = 0;
    for (let r = 0; r < 3; r++)
      V.forEach((v) => {
        n++;
        html += n % 3 !== 0 ? `<h6>${subrayar(v.titulo)}</h6>` : `<h6>${v.titulo}</h6>`;
        html += v.texto.split(/\n\s*\n/).map((p) => `<p>${p}</p>`).join("");
      });
    capa.innerHTML = html;
  } else if (tipo === "e") {
    const sitios = [[-60, 40, -8], [86, 10, 7], [-40, 62, 5], [84, 70, -6], [40, -14, 3], [10, 90, -4]];
    capa.innerHTML = sitios
      .map(([x, y, r], i) => `<div class="recorte" style="left:${x}%;top:${y}%;rotate:${r}deg;background-position:${-i * 140}px ${-i * 210}px;${x < 0 ? "left:-120px" : ""}"></div>`)
      .join("");
  } else capa.innerHTML = "";
}
