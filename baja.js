// Calculadora de la baja médica.
// Reglas: Ley General de la Seguridad Social (arts. 169 a 174), redacción en vigor desde el 1/12/2026.
// ★ TOPE: base máxima de cotización al mes de 2026. Cambia cada enero.
const TOPE = 5101.2;
const MAX_DIAS = 545;

// Convenios leídos uno a uno en el BOE (18/12/2026). NO añadir ninguno sin leer su artículo.
// fin: último día de vigencia que pone el propio convenio; pasado ese día, la página avisa.
const CONVENIOS = [
  { id: "accion", g: "Cuidar y curar", nombre: "Acción e intervención social", art: "52", fin: "2029-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-4641",
    comun: ["La empresa pone lo que falta para llegar al 100 % de tu base del mes anterior, desde el primer día.", "Ojo: si en tu centro está de baja el 10 % de la plantilla, en las bajas de menos de 15 días puede quedarse en el 80 %."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base, desde el primer día."] },
  { id: "banca", g: "Oficinas y bancos", nombre: "Banca", art: "43", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-47",
    comun: ["La empresa pone lo que falta para llegar al 100 % de lo que te tocaría por convenio, durante 18 meses."],
    laboral: ["Ese artículo solo habla de enfermedad. Pregunta en tu empresa qué pasa si es un accidente de trabajo."] },
  { id: "consultoria", g: "Oficinas y bancos", nombre: "Consultoría e informática", art: "26", fin: "2027-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-7766",
    comun: ["Si la enfermedad dura más de 30 días, la empresa pone lo que falta para llegar al 100 % del sueldo desde el día 5, durante 12 meses como mucho.", "Si dura 30 días o menos, ese artículo no dice que haya extra."],
    laboral: ["Ese artículo solo concreta el extra para enfermedad. Pregunta en tu empresa qué pasa si es un accidente de trabajo."] },
  { id: "discapacidad", g: "Cuidar y curar", nombre: "Centros de atención a personas con discapacidad", art: "75", fin: "2027-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-7169",
    comun: ["Primera baja del año: el 100 % de tu sueldo de cada mes, hasta el final.", "Segunda baja del año: el 60 % los 3 primeros días y el 75 % desde el día 4.", "Tercera baja del año: no hay extra.", "Si trabajas en un centro educativo, mira el artículo 110: es distinto."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, toda la baja."] },
  { id: "gasolineras", g: "Tiendas y supermercados", nombre: "Gasolineras", art: "59", fin: "2027-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-21085",
    comun: ["Si te ingresan en el hospital: hasta el 100 % los 15 primeros días de hospital.", "Si tienes una enfermedad de su lista (por ejemplo, hernia de disco, un hueso roto o un infarto): del día 11 al 20, hasta el 85 % de tu base; del 21 al 90, hasta el 100 %.", "Para las demás enfermedades no hemos encontrado ningún extra.", "Ojo: este extra se puede quitar si falta mucha gente por enfermedad."],
    laboral: ["La empresa pone lo que falta para llegar a tu sueldo real."] },
  { id: "almacenes", g: "Tiendas y supermercados", nombre: "Grandes almacenes", art: "50", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-13740",
    comun: ["Los 3 primeros días no cobras. Si es tu única baja del año, te los pagan al acabar el año. Hay excepciones, como el hospital o el cáncer.", "Después, la empresa pone lo que falta para llegar al 100 % del sueldo base, que puede ser menos que tu sueldo entero."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo base, que puede ser menos que tu sueldo entero."] },
  { id: "hosteleria", g: "Comida y hoteles", nombre: "Hostelería: bar, restaurante, hotel" },
  { id: "mercadona", g: "Tiendas y supermercados", nombre: "Mercadona", art: "33", fin: "2028-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-3851",
    comun: ["La empresa pone lo que falta para llegar al 100 % del sueldo base y las pagas, desde el primer día y hasta 18 meses.", "El complemento del puesto solo te lo pagan si cumples varias condiciones."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo base y las pagas, desde el primer día y hasta 18 meses.", "El complemento del puesto solo te lo pagan si cumples varias condiciones."] },
  { id: "seguridad", g: "Limpieza, transporte y seguridad", nombre: "Seguridad privada: vigilantes", art: "51", fin: "2030-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-8569",
    comun: ["Días 1 a 3: el 50 % de tu base, una sola vez al año.", "Días 4 a 20: hasta el 80 %, dos veces al año como mucho.", "Días 21 a 40: hasta el 100 %.", "Días 41 a 60: hasta el 90 %.", "Días 61 a 90: hasta el 80 %. Puede seguir hasta el día 100 si no tuviste otra baja en los 12 meses de antes.", "Después, solo lo que marca la ley. Si te ingresan en el hospital, es distinto."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de lo que marcan las tablas del convenio."] },
  { id: "telefono", g: "Oficinas y bancos", nombre: "Teleoperadores (contact center)", art: "70", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-13741",
    comun: ["Días 1 a 3: el 70 % del sueldo de convenio, con un tope de 9 días al año.", "Días 4 a 20: el 75 %.", "Desde el día 21: el 100 %, hasta un año.", "Si te ingresan en el hospital: el 100 % desde el primer día."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo de convenio, desde el primer día."] },
  { id: "ropa", g: "Tiendas y supermercados", nombre: "Tiendas de ropa y zapatos de grandes cadenas", art: "43", fin: "2028-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-16628",
    comun: ["El convenio no pone una cifra. Dice que cada empresa siga pagando lo que ya pagaba. Pregunta en la tuya."],
    laboral: ["El convenio no pone una cifra. Dice que cada empresa siga pagando lo que ya pagaba. Pregunta en la tuya."] },
  { id: "ahorramas", g: "Tiendas y supermercados", nombre: "Ahorramas", art: "29", fin: "2027-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-19506", sigue: true,
    comun: ["Primera baja del año: el 50 % del sueldo base los días 1 a 3, el 75 % del día 4 al 15 y el 100 % desde el 16.","Desde la segunda baja del año, el convenio no pone extra.","Si te ingresan o te operan en el hospital: el 100 % del sueldo base desde el primer día.","Dura 12 meses como mucho."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo base, desde el primer día. Dura 12 meses como mucho."] },
  { id: "carrefour", g: "Tiendas y supermercados", nombre: "Supermercados Champion, Supeco y Supersol (grupo Carrefour)", art: "45", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-14204",
    comun: ["Los 3 primeros días no cobras. Si es tu única baja del año, te los pagan al acabar el año.","Primera baja del año: hasta el 100 % del sueldo fijo.","Segunda baja del año: hasta el 95 %.","Tercera baja y las siguientes: hasta el 90 %.","Si te ingresan en el hospital: el 100 % los días que estés ingresado.","Se acaba si la empresa deja de adelantarte el dinero."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo fijo, mientras sea ella quien te adelanta el dinero."] },
  { id: "consum", g: "Tiendas y supermercados", nombre: "Consum", art: "41", fin: "2029-01-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-2123", sigue: true,
    comun: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, 12 meses como mucho.","Ojo: lo puedes perder si no vas a la revisión médica de la empresa, si tu baja dura más de lo que la Seguridad Social calcula para lo que tienes, o si repites bajas en un año."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, 12 meses como mucho.","Ojo: lo puedes perder si no vas a la revisión médica de la empresa, si tu baja dura más de lo calculado o si repites bajas en un año."] },
  { id: "decathlon", g: "Tiendas y supermercados", nombre: "Decathlon", art: "43", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-14062", sigue: true,
    comun: ["La empresa pone lo que falta para llegar al 100 % de tu base del mes anterior. Dura 12 meses, y puede alargarse 6 más.","Ojo: si tienes varias bajas en 18 meses, desde la tercera ya no hay extra. Hay excepciones, como el embarazo o el hospital."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base del mes anterior. Dura 12 meses, y puede alargarse 6 más."] },
  { id: "dia", g: "Tiendas y supermercados", nombre: "Dia", art: "64", fin: "2028-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-16128", sigue: true,
    comun: ["Desde el día 4: la empresa pone lo que falta para llegar al 100 % del sueldo base, 12 meses como mucho.","Los días 1 a 3: si es tu única baja del año, te los pagan en febrero del año siguiente.","Si en toda la empresa falta poca gente, los 3 primeros días se pagan en todas las bajas."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo base, desde el primer día. Dura 12 meses como mucho."] },
  { id: "eroski", g: "Tiendas y supermercados", nombre: "Eroski", art: "38", fin: "2023-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2022-6885", sigue: true,
    comun: ["Primera baja del año: hasta el 100 % de tu base.","Segunda baja del año: hasta el 90 %.","Tercera baja y las siguientes: hasta el 80 %.","Es desde el primer día y dura 18 meses como mucho."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base, desde el primer día. Dura 18 meses como mucho."] },
  { id: "lidl", g: "Tiendas y supermercados", nombre: "Lidl", art: "52", fin: "2030-02-28", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-25614",
    comun: ["Los días 1 a 3: en la primera baja del año te pagan el 100 % de tu sueldo fijo.","Después: la empresa pone lo que falta para llegar al 100 % de tu sueldo fijo, 12 meses como mucho."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de lo que ganaste el mes anterior, desde el primer día."] },
  { id: "tienda", g: "Tiendas y supermercados", nombre: "Otra tienda o supermercado", motivo: "Aún no hemos leído el convenio de tu tienda." },
  { id: "comidarapida", g: "Comida y hoteles", nombre: "Grandes cadenas de restaurantes", art: "24", fin: "2025-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2022-20784", sigue: true,
    comun: ["Primera baja del año: la empresa pone lo que falta para llegar al 100 % de tu base, desde el primer día. No cuentan las partes del sueldo que cambian cada mes.","Si tienes cáncer, te pagan así toda la baja, aunque no sea la primera.","La primera baja por ingreso en el hospital o por una operación también se paga así, aunque ya hayas tenido otra baja ese año."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base del mes anterior, desde el primer día. Dura 12 meses como mucho."] },
  { id: "comedores", g: "Comida y hoteles", nombre: "Comedores de colegios, hospitales y empresas", art: "37", fin: "2025-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-12598", sigue: true,
    comun: ["Primera baja del año: hasta el 100 % de tu sueldo real.","Segunda baja del año: hasta el 100 % del sueldo de convenio.","Tercera baja y las siguientes: solo hay extra desde el día 21.","Dura 12 meses como mucho."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo real. Dura 12 meses como mucho."] },
  { id: "ambulancias", g: "Cuidar y curar", nombre: "Ambulancias", art: "63", fin: "2025-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2020-11228", sigue: true,
    comun: ["Desde el tercer día: la empresa pone lo que falta para llegar al sueldo base, la antigüedad y el plus de convenio.","Si te operan o te ingresan: desde ese mismo día."],
    laboral: ["La empresa pone lo que falta para llegar al sueldo base, la antigüedad y el plus de convenio, desde el primer día."] },
  { id: "dependencia", g: "Cuidar y curar", nombre: "Residencias de mayores y ayuda a domicilio", art: "47", fin: "2025-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-13742", sigue: true,
    comun: ["No hemos encontrado ningún extra para enfermedad en el convenio de toda España. Mira si hay uno en tu comunidad, tu provincia o tu empresa."],
    laboral: ["Hasta el día 90: la empresa pone lo que falta para llegar al 100 % del sueldo.","Del día 91 al 120: hasta el 95 %.","Del día 121 al 180: hasta el 90 %.","Después, solo lo que marca la ley."] },
  { id: "farmacia", g: "Cuidar y curar", nombre: "Farmacias", art: "47", fin: "2024-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2022-23018", sigue: true,
    comun: ["Si te ingresan en el hospital o tienes una enfermedad grave de la lista que usa el convenio: te pagan todo tu sueldo desde el primer día, 6 meses como mucho.","En las demás enfermedades, ese artículo no pone extra."],
    laboral: ["La empresa pone lo que falta para llegar a todo tu sueldo."] },
  { id: "concertado", g: "Enseñar", nombre: "Colegio concertado", art: "74", fin: "2024-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2021-15665", sigue: true,
    comun: ["Los 3 primeros meses: hasta el 100 % de tu sueldo.","Profesores a los que paga la comunidad autónoma: los 7 primeros meses.","Después, un mes más por cada 3 años que lleves en la empresa.","Puede cambiar según tu comunidad."],
    laboral: ["Los 3 primeros meses: hasta el 100 % de tu sueldo.","Profesores a los que paga la comunidad autónoma: los 7 primeros meses.","Después, un mes más por cada 3 años que lleves en la empresa.","Puede cambiar según tu comunidad."] },
  { id: "privado", g: "Enseñar", nombre: "Colegio privado sin concierto", art: "43", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-15501", sigue: true,
    comun: ["Los 3 primeros meses: la empresa pone lo que falta para llegar al 100 % de tu base."],
    laboral: ["Los 3 primeros meses: la empresa pone lo que falta para llegar al 100 % de tu base.","Después, un mes más por cada 3 años que lleves en la empresa."] },
  { id: "infantil", g: "Enseñar", nombre: "Escuela infantil o guardería", art: "38", fin: "2027-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-11289", sigue: true,
    comun: ["Los 3 primeros meses: la empresa pone lo que falta para llegar al 100 % del sueldo de convenio. En las pagas extra no."],
    laboral: ["Los 3 primeros meses: la empresa pone lo que falta para llegar al 100 % del sueldo de convenio. En las pagas extra no."] },
  { id: "monitores", g: "Enseñar", nombre: "Monitores de ocio y extraescolares", art: "89", fin: "2027-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-5694", sigue: true,
    comun: ["Del día 4 al 21: cobras el 75 % de tu base del mes anterior.","Desde entonces, solo lo que marca la ley."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de lo que ganabas al mes."] },
  { id: "jardineria", g: "Limpieza, transporte y seguridad", nombre: "Jardinería", art: "46", fin: "2030-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-2227",
    comun: ["Si la baja dura 8 días o menos: hasta el 75 % de tu sueldo.","Si dura más de 8 días: hasta el 100 %, contando desde el primer día.","Si te ingresan en el hospital: el 100 % desde el principio.","El plus de transporte no cuenta."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, toda la baja. El plus de transporte no cuenta."] },
  { id: "limpieza", g: "Limpieza, transporte y seguridad", nombre: "Limpieza de edificios y oficinas" },
  { id: "basura", g: "Limpieza, transporte y seguridad", nombre: "Limpieza de calles y recogida de basura", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-22044", motivo: "En el convenio de toda España no hemos encontrado ningún extra para las bajas. Puede ponerlo el de tu provincia o el de tu empresa, y esos aún no los hemos leído." },
  { id: "transporte", g: "Limpieza, transporte y seguridad", nombre: "Camiones, reparto y logística", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2012-4367", motivo: "En el convenio de toda España no hemos encontrado ningún extra para las bajas. Puede ponerlo el de tu provincia o el de tu empresa, y esos aún no los hemos leído." },
  { id: "construccion", g: "Obras y fábricas", nombre: "Construcción", art: "70", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-19903", sigue: true,
    comun: ["Si te ingresan en el hospital: hasta el 100 % del sueldo base y los pluses de tu convenio provincial, mientras estés ingresado y 60 días después.","Para lo demás, mira el convenio de tu provincia. Puede poner otro extra."],
    laboral: ["Si te ingresan en el hospital: hasta el 100 % del sueldo base y los pluses de tu convenio provincial, mientras estés ingresado y 60 días después.","Para lo demás, mira el convenio de tu provincia. Puede poner otro extra."] },
  { id: "carnicas", g: "Obras y fábricas", nombre: "Industria de la carne", art: "", fin: "2025-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-13965", sigue: true,
    comun: ["Si te operan y te quedas ingresado, te dan un poco más por cada día de hospital: 13,85 € en 2025.","Para las demás enfermedades no hemos encontrado ningún extra."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base, sin contar las pagas extra ni las horas extra."] },
  { id: "quimica", g: "Obras y fábricas", nombre: "Industria química", art: "37", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-3083", sigue: true,
    comun: ["Si te ingresan en el hospital: hasta el 100 % del sueldo fijo, también mientras te recuperas.","Si te operan y vuelves a casa el mismo día: también, si tardas más de 15 días seguidos en recuperarte.","Para las demás enfermedades no pone una cifra. Algunas empresas sí dan un extra. Pregunta en la tuya."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo fijo."] },
  { id: "metal", g: "Obras y fábricas", nombre: "Metal: talleres, fábricas e instalaciones", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2022-479", motivo: "En el convenio de toda España no hemos encontrado ningún extra para las bajas. Puede ponerlo el de tu provincia o el de tu empresa, y esos aún no los hemos leído." },
  { id: "cajas", g: "Oficinas y bancos", nombre: "Cajas de ahorros", art: "64 y 65", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-11521",
    comun: ["Días 1 a 3: el 100 % las dos primeras veces del año. Después, el 80 %.","Desde el día 4 y hasta el año: hasta el 100 %.","Si se alarga 6 meses más: hasta el 87,5 %."],
    laboral: ["El primer año: hasta el 100 %.","Si se alarga 6 meses más: hasta el 87,5 %."] },
  { id: "seguros", g: "Oficinas y bancos", nombre: "Compañías de seguros y mutuas", art: "64", fin: "2028-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-16077",
    comun: ["La empresa pone lo que falta para llegar a todo tu sueldo, 18 meses como mucho."],
    laboral: ["La empresa pone lo que falta para llegar a todo tu sueldo, 18 meses como mucho."] },
  { id: "gimnasios", g: "Otros", nombre: "Gimnasios y piscinas", art: "59", fin: "2025-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-1506", sigue: true,
    comun: ["Solo hay extra si te ingresan en el hospital: hasta el 100 % de tu base, también mientras te recuperas."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base."] },
  { id: "peluqueria", g: "Otros", nombre: "Peluquería y estética", art: "30", fin: "2026-12-31", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-21671", sigue: true,
    comun: ["Para una enfermedad no pone ningún extra.","En algunas comunidades hay otro convenio. Mira cuál es el tuyo."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo real, desde el primer día.","En algunas comunidades hay otro convenio. Mira cuál es el tuyo."] },
];
// trabajos que cambian según la provincia: su lista está en hosteleria.js y limpieza.js
const POR_PROVINCIA = {
  hosteleria: { nombre: "Hostelería", lista: typeof HOSTELERIA !== "undefined" ? HOSTELERIA : {} },
  limpieza: { nombre: "Limpieza", lista: typeof LIMPIEZA !== "undefined" ? LIMPIEZA : {} },
};
// grupos del desplegable, en este orden; dentro, por orden alfabético y «Otra…» al final
const GRUPOS = ["Comida y hoteles","Tiendas y supermercados","Cuidar y curar","Enseñar","Limpieza, transporte y seguridad","Obras y fábricas","Oficinas y bancos","Otros"];
const CORREO = "convenios.enqueteafecta@gmail.com";
const REGCON = "https://expinterweb.mites.gob.es/regcon/";

// Devuelve los tramos { de, a, pct, paga } de una baja de «dias» días
// quien: empleado · hogar (art. 251: quien contrata paga del 4 al 8 y el resto es pago directo) · autonomo
function tramosBaja({ quien, causa, dias }) {
  const auto = quien === "autonomo";
  const hogar = quien === "hogar";
  const jefe = hogar ? "La casa que te contrata" : "Tu empresa";
  const mutua = auto ? "Tu mutua" : hogar ? "La mutua o la Seguridad Social" : "La mutua o la Seguridad Social";
  const todos = causa === "laboral"
    ? [
        { de: 1, a: 1, pct: auto ? 0 : 1, paga: auto ? "Ese día no cobras" : jefe + "" },
        { de: 2, a: MAX_DIAS, pct: 0.75, paga: mutua },
      ]
    : [
        { de: 1, a: 3, pct: 0, paga: "" },
        { de: 4, a: hogar ? 8 : 15, pct: 0.6, paga: auto ? mutua : jefe },
        { de: hogar ? 9 : 16, a: 20, pct: 0.6, paga: mutua },
        { de: 21, a: MAX_DIAS, pct: 0.75, paga: mutua },
      ];
  return todos.filter((t) => t.de <= dias).map((t) => ({ ...t, a: Math.min(t.a, dias) }));
}

// d.mejora = lo que pone el convenio, además de la ley (nunca resta):
//   escalones: [{ desde: día, pct: 0 a 1 }] · modo: "hasta" (completa hasta ese %) o "mas" (extra aparte)
//   tope: último día que se paga · sueldo: € al mes sobre los que habla el convenio
function extraDia(d, dia) {
  const m = d.mejora;
  if (!m || dia > (m.tope || MAX_DIAS)) return 0;
  const e = m.escalones.filter((x) => x.desde <= dia).sort((a, b) => b.desde - a.desde)[0];
  if (!e) return 0;
  const delConvenio = e.pct * (m.sueldo || d.base) / 30;
  if (m.modo === "mas") return delConvenio;
  const t = tramosBaja(d).find((x) => x.de <= dia && dia <= x.a);
  return Math.max(0, delConvenio - t.pct * Math.min(d.base, TOPE) / 30);
}
function calcularBaja(d) {
  const diaria = Math.min(d.base, TOPE) / 30;
  const tramos = tramosBaja(d).map((t) => ({ ...t, euros: (t.a - t.de + 1) * t.pct * diaria }));
  const ley = tramos.reduce((s, t) => s + t.euros, 0);
  let extra = 0;
  for (let dia = 1; dia <= d.dias; dia++) extra += extraDia(d, dia);
  return { tramos, ley, extra, entero: (d.base / 30) * d.dias, total: ley + extra, topado: d.base > TOPE };
}

// euros de cada día, del 1 al último: lo de la ley más el extra
const porDia = (d) => tramosBaja(d).flatMap((t) => Array.from({ length: t.a - t.de + 1 }, (_, i) => t.pct * Math.min(d.base, TOPE) / 30 + extraDia(d, t.de + i)));

if (typeof module !== "undefined") module.exports = { calcularBaja, porDia, CONVENIOS };

if (typeof document !== "undefined") {
  const $ = (s) => document.querySelector(s);
  const eur = (n) => Math.round(n).toLocaleString("es-ES", { useGrouping: "always" }) + " €";
  // «6 € de cada 10 €» en vez de «60 %»
  const parte = (n) => (n === 0 ? "No te dan nada." : n === 1 ? "Cobras el día entero." : `Te dan ${n === 0.75 ? "7,50" : n * 10} € de cada 10 €.`);

  const parteLey = (n) => (n === 0 ? "La ley no te da nada. Mira si tu convenio sí." : n === 1 ? parte(n) : parte(n).replace("Te dan", "La ley te da"));

  $("#trabajo").innerHTML = '<option value="">Elige tu trabajo</option>' + GRUPOS.map((g) => `<optgroup label="${g}">` + CONVENIOS.filter((c) => c.g === g).sort((a, b) => (a.id === "tienda") - (b.id === "tienda") || a.nombre.localeCompare(b.nombre, "es")).map((c) => `<option value="${c.id}">${c.nombre}</option>`).join("") + "</optgroup>").join("") + '<option value="otro">Mi trabajo no está en la lista</option>';
  // rellena las provincias del trabajo elegido, sin perder la que ya estaba puesta
  let deQuien = "";
  const ponProvincias = () => {
    const id = $("#trabajo").value, zona = POR_PROVINCIA[id];
    if (!zona || deQuien === id) return;
    const antes = $("#provincia").value, orden = (p) => p.replace("A Coruña", "Coruña");
    $("#provincia").innerHTML = '<option value="">Elige tu provincia</option>' + Object.keys(zona.lista).sort((a, b) => orden(a).localeCompare(orden(b), "es")).map((p) => `<option>${p}</option>`).join("");
    $("#provincia").value = zona.lista[antes] ? antes : "";
    deQuien = id;
  };

  // palabras difíciles que pueden salir en la ficha del convenio: se explican debajo, solo si salen
  const RARAS = [
    [/sueldo base/i, "Sueldo base", "la parte fija de tu sueldo, sin los extras. En la nómina pone «salario base»."],
    [/antigüedad/i, "Antigüedad", "lo que te pagan de más por llevar años en la empresa."],
    [/\bplus(es)?\b/i, "Plus", "un dinero extra que se suma al sueldo base."],
    [/complementos?\b/i, "Complemento", "un dinero extra que se suma al sueldo base."],
    [/\b(tu|la) base\b/i, "Tu base", "el número que miran para saber cuánto cobras. Es el de la pregunta 3."],
    [/el alta\b/i, "El alta", "el día en que el médico te dice que ya puedes trabajar."],
    [/plantilla/i, "Plantilla", "toda la gente que trabaja en la empresa."],
  ];
  const explicar = (textos) => {
    const salen = RARAS.filter(([r]) => textos.some((t) => r.test(t.replace(/<[^>]*>/g, ""))));
    return salen.length ? `<p class="raras">${salen.map(([, n, d]) => `<b>${n}:</b> ${d}`).join("<br>")}</p>` : "";
  };

  // preguntas sin contestar: el resultado no sale hasta que no falte ninguna (la 5 y la 6 son solo para quien trabaja en una empresa)
  const faltan = () => {
    const f = $("#calc"), n = [];
    if (!(+$("#base").value > 0)) n.push(3);
    if (!(+$("#dias").value >= 1)) n.push(4);
    if (f.quien.value === "empleado") {
      if (!$("#trabajo").value) n.push(5); // la provincia no para la cuenta: solo cambia la ficha del convenio
      if (!f.convenio.value) n.push(6);
    }
    return n;
  };

  function pintarConvenio(id, causa) {
    const hayCuenta = !faltan().length;
    const caja = $("#ficha-conv");
    caja.hidden = !id;
    if (!id) return;
    const enlace = (u, t) => `<a class="enlace" href="${u}" target="_blank" rel="noopener">${t} →</a>`;
    const zona = POR_PROVINCIA[id];
    const provincia = $("#provincia").value;
    if (zona && !provincia) {
      caja.innerHTML = "<h3>¿En qué provincia trabajas?</h3><p>" + (hayCuenta ? "La cuenta de arriba ya vale: es lo mínimo que manda la ley. " : "") + "Tu empresa puede pagarte más, y eso cambia según la provincia.</p><p><button type=\"button\" class=\"ver-todos\" data-provincia>Elegir mi provincia</button></p>";
      return;
    }
    const c = zona ? zona.lista[provincia] : CONVENIOS.find((x) => x.id === id);
    if (!c || c.motivo) {
      if ($("#calc").convenio.value === "si") { caja.hidden = true; return; } // ya está poniendo sus datos
      caja.innerHTML = `<h3>${c ? (zona ? zona.nombre + " en " + provincia : c.nombre) + ": aún sin datos" : "Aún no tenemos tu trabajo"}</h3><p>${c ? c.motivo + " " : ""}No queremos inventarnos una cifra.${hayCuenta ? " Arriba ves lo mínimo que manda la ley." : ""}</p><p><b>También puedes sacarlo tú.</b> Te enseñamos cómo, paso a paso.</p><p><a class="enlace" href="#miconvenio">Enséñame cómo →</a></p>${c && c.url ? `<p>${enlace(c.url, "Ver el convenio de toda España")}</p>` : ""}`;
      return;
    }
    const art = causa === "laboral" && c.artLaboral !== undefined ? c.artLaboral : c.art;
    const [a, m, d] = c.fin.split("-");
    const fecha = `${+d}/${+m}/${a}`;
    const caducado = new Date() > new Date(c.fin + "T23:59:59");
    const vigencia = !caducado ? `Vale hasta el ${fecha}.`
      : c.sigue ? `Su fecha acabó el ${fecha}, pero el propio convenio dice que se sigue aplicando ${c.plazo ? `mientras se negocia otro, ${c.plazo} como mucho` : "hasta que haya uno nuevo"}. <b>Mira si ya lo hay.</b>`
      : `<b>Ojo: este convenio acababa el ${fecha}.</b> ${c.duda ? "No hemos podido confirmar si sigue valiendo. Pregúntalo en tu empresa o a un sindicato." : "Mira si ya hay uno nuevo."}`;
    caja.innerHTML = `<h3>${zona ? zona.nombre + " en " + provincia : "Qué pone tu convenio"}</h3><ul>${c[causa].map((t) => `<li>${t}</li>`).join("")}</ul>${/(sueldo|salario) base|sueldo fijo/i.test(c[causa].join(" ")) ? `<p class="ojo-plus"><b>Ojo: aquí no entra todo tu sueldo.</b> El extra de tu empresa va por ${/sueldo fijo/i.test(c[causa].join(" ")) ? "el sueldo fijo" : "el <b>sueldo base</b>"} y lo que se nombre ahí arriba. <b>Los demás pluses no entran.</b> <a class="enlace" href="#pluses">¿Cuentan mis pluses? →</a></p>` : ""}${explicar(c[causa])}
      <p>${!hayCuenta ? "" : $("#calc").convenio.value === "si" ? "Arriba hemos sumado el extra que has escrito tú, no este." : "<b>Arriba no hemos sumado nada de esto.</b> Arriba está lo mínimo que manda la ley."} Si tu empresa tiene su propio convenio, puede ser distinto.</p>
      <p class="src">${vigencia}</p>
      <p>¿Quieres sumarlo? <button type="button" class="ver-todos" data-poner>Copia los datos en la pregunta 6</button></p>
      ${enlace(c.url, "Leerlo en " + (c.copia ? "una copia del boletín oficial" : zona ? "el boletín oficial" : "el BOE") + (art ? ", artículo " + art : ""))}${c.entero ? `<p class="src">Se abre el boletín entero. Busca dentro «limpieza de edificios».${c.pesa ? ` Ojo: pesa mucho (${c.pesa}). Mejor ábrelo con wifi.` : ""}</p>` : ""}`;
  }

  // calendario con los euros de cada día, de 30 en 30 días
  let euros = [], diaria = 0, pagina = 0;
  const num = (n) => n.toLocaleString("es-ES", { minimumFractionDigits: Math.abs(n - Math.round(n)) < 0.005 ? 0 : 2, maximumFractionDigits: 2 });
  function pintarDiario() {
    $("#diario").hidden = !euros.length;
    if (!euros.length) return;
    const paginas = Math.ceil(euros.length / 30);
    pagina = Math.max(0, Math.min(pagina, paginas - 1));
    const desde = pagina * 30, hasta = Math.min(desde + 30, euros.length), trozo = euros.slice(desde, hasta);
    $("#diario-mes").textContent = trozo.length === 1 ? `Día ${hasta}` : `Días ${desde + 1} a ${hasta}`;
    $("#dia-antes").disabled = pagina === 0;
    $("#dia-luego").disabled = pagina === paginas - 1;
    $("#diario-cal").innerHTML = trozo.map((e, i) => `<span style="--p:${Math.min(100, Math.round(e / diaria * 100))}%"><small>${desde + i + 1}</small><b>${num(e)} <u>€</u></b></span>`).join("");
    // por qué los primeros días salen a 0 €
    const f = $("#calc"), cero = $("#diario-cero");
    cero.hidden = pagina > 0 || euros[0] !== 0;
    const primero = euros.findIndex((e) => e > 0); // -1: baja de 3 días o menos
    cero.innerHTML = "<b>¿Por qué pone 0 €?</b> " + (f.causa.value === "laboral" ? "Si eres autónomo y te haces daño trabajando, empiezas a cobrar al día siguiente." : "Cuando te pones malo, la ley no te da nada los 3 primeros días." + (primero < 0 || primero === 3 ? " Empiezas a cobrar el día 4." : "")) + (f.causa.value === "comun" && f.quien.value === "empleado" && f.convenio.value === "nose" ? " Algunas empresas sí los pagan: mira tu convenio." : "");
    $("#diario-suma").innerHTML = `${trozo.length === 1 ? "Ese día suma" : "Estos días suman"} <b>${num(trozo.reduce((s, e) => s + e, 0))} €</b>.`;
  }

  // En pantallas anchas reparte los dos trozos de debajo (la cuenta por días y el calendario) para que las dos columnas acaben a una altura parecida. En el móvil van siempre después del resultado.
  function repartir() {
    const trozos = [$("#por-dias"), $("#diario")], alto = trozos.map((x, i) => (i && x.parentElement.className === "calc" ? x.firstElementChild.offsetHeight + x.lastElementChild.offsetHeight : x.offsetHeight) + 24);
    let mejor = [1, 1]; // 0 = debajo de las preguntas, 1 = debajo del resultado, 2 = a lo ancho, debajo de las dos (solo el calendario)
    if (euros.length && matchMedia("(min-width: 821px)").matches) {
      const hueco = ([a, b]) => (b === 2 ? 150 : 0) + Math.abs($("#calc").offsetHeight + (a ? 0 : alto[0]) + (b === 0 ? alto[1] : 0) - $("#res-cuenta").offsetHeight - (a ? alto[0] : 0) - (b === 1 ? alto[1] : 0));
      mejor = [[1, 1], [1, 0], [0, 1], [0, 0], [1, 2], [0, 2]].sort((x, y) => hueco(x) - hueco(y))[0];
    }
    const sitio = trozos.map((x, i) => $([".calc-izq", ".calc-res", ".calc"][mejor[i]]));
    if (trozos.some((x, i) => x.parentElement !== sitio[i])) trozos.forEach((x, i) => sitio[i].append(x));
  }

  function pintar() {
    euros = [];
    pintarResultado();
    $("#por-dias").hidden = $("#ojo-cuenta").hidden = !euros.length;
    // la guía solo vale para quien trabaja en una empresa
    $("#gancho-guia").hidden = !euros.length || ($("#calc").quien.value || "empleado") !== "empleado";
    $("#aviso-guia").hidden = ($("#calc").quien.value || "empleado") !== "empleado";
    pintarDiario();
    $(".calc").classList.toggle("sin-res", !euros.length);
    repartir();
  }

  function pintarResultado() {
    const f = $("#calc");
    const quien = f.quien.value || "empleado";
    const causa = f.causa.value || "comun";
    const auto = quien === "autonomo";
    const funcionario = quien === "funcionario";
    $("#caja-convenio").hidden = $("#caja-trabajo").hidden = quien !== "empleado";
    ponProvincias();
    const trabajo = $("#trabajo").value, zona = POR_PROVINCIA[trabajo], prov = $("#provincia").value;
    $("#caja-provincia").hidden = !zona;
    $("#caja-provincia").classList.toggle("falta", !!zona && !prov);
    const elegido = zona ? prov && zona.lista[prov] : CONVENIOS.find((x) => x.id === trabajo);
    const sinDatos = elegido && elegido.motivo;
    $("#caja-correo").hidden = trabajo !== "otro" && !sinDatos;
    $("#no-encuentro").hidden = !$("#caja-correo").hidden;
    $("#correo-titulo").textContent = sinDatos ? (zona ? `Aún no tenemos ${zona.nombre.toLowerCase()} en ${prov}.` : "Aún no tenemos tu convenio.") : "¿Tu trabajo no aparece?";
    pintarConvenio(quien === "empleado" ? $("#trabajo").value : "", causa);
    const mejoraSi = f.convenio.value === "si";
    $("#caja-mejora").hidden = !mejoraSi;
    $("#res-funcionario").hidden = !funcionario;
    $("#res-cuenta").hidden = funcionario;
    $("#resto-datos").hidden = funcionario;
    if (funcionario) return;
    $("#base-ayuda").innerHTML = auto
      ? "Pon tu «base de cotización», la que elegiste en la Seguridad Social. No es lo que cobras a tus clientes."
      : quien === "hogar"
      ? "Pon tu «base de cotización». Viene en el papel de tu alta en la Seguridad Social. Puede no ser igual que lo que cobras."
      : `Antes de que te quiten los impuestos. <b>Suma también tus pluses</b>${causa === "laboral" ? "" : ", pero no las horas extra"}. <b>¿Te dan las pagas extra aparte?</b> Suma las de todo el año, divide entre 12 y añádelo. Por ejemplo, dos pagas de 1.200 € son 200 € más al mes. ¿Lo quieres exacto? Coge la nómina de dos meses antes de la baja (o la del mes de antes, si la baja empezó antes del 1 de diciembre de 2026) y busca abajo «base de contingencias ${causa === "laboral" ? "profesionales». Si haces horas extra, la cuenta puede variar" : "comunes». Ese es el número"}. Ahí ya está todo sumado.`;
    const base = Math.max(0, parseFloat($("#base").value) || 0);
    const dias = Math.min(MAX_DIAS, Math.max(0, Math.floor(+$("#dias").value) || 0));
    document.querySelectorAll("#rapidos button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.dias === dias));
    const sin = faltan();
    if (sin.length) {
      $("#res-tit").textContent = "Tu resultado";
      $("#total").textContent = "";
      $("#frente").textContent = `Aún no sale. Te ${sin.length > 1 ? "faltan las preguntas" : "falta la pregunta"} ${sin.join(", ").replace(/, (\d)$/, " y $1")}.` + (sin.join() === "6" ? " Si no lo sabes, marca «No lo sé»." : sin.join() === "5" ? " Elige tu trabajo. Si no está, pulsa «No encuentro mi trabajo»." : "");
      $("#nota-mejora").hidden = true;
      $("#tramos").innerHTML = "";
      $("#aviso").textContent = "";
      return;
    }
    $("#mejora-caso").textContent = causa === "laboral"
      ? "Mira qué pone tu convenio para cuando te haces daño trabajando."
      : "Mira qué pone tu convenio para cuando te pones malo.";
    const desde = Math.floor(+$("#desde-1").value), pct = Math.min(100, parseFloat($("#pct-1").value) || 0) / 100;
    const conDatos = quien === "empleado" && mejoraSi;
    const mejora = conDatos && desde >= 1 && pct > 0 ? { escalones: [{ desde, pct }], modo: "hasta", tope: MAX_DIAS, sueldo: base } : null;
    const r = calcularBaja({ quien, causa, base, dias, mejora });
    euros = porDia({ quien, causa, base, dias, mejora });
    diaria = Math.min(base, TOPE) / 30;
    // sin los datos de su convenio solo sabemos lo que manda la ley: se dice «como mínimo»
    const soloLey = quien === "empleado" && f.convenio.value !== "no" && !mejora;
    $("#res-tit").textContent = soloLey ? "Cobrarías, como mínimo, unos" : "Cobrarías unos";
    $("#gancho-toca").textContent = soloLey ? "Esto es lo mínimo que te toca." : "Esto es lo que te toca.";
    $("#tramos-tit").innerHTML = `<b>${soloLey ? "Lo que manda la ley, día a día" : "De dónde sale ese dinero"}</b>`;
    $("#diario-tit").textContent = soloLey ? "Cuánto te dan cada día, como mínimo" : "Cuánto te dan cada día";
    $("#total").textContent = eur(r.total);
    const d = dias === 1 ? "1 día" : `${dias} días`;
    $("#frente").innerHTML = auto
      ? `en total, por ${d} de baja.`
      : r.entero - r.total < 0.5
        ? `en total, por ${d} de baja. Lo mismo que si trabajaras.`
        : `en total, por ${d} de baja. ${soloLey ? `Es lo mínimo que manda la ley. Tus pluses ya cuentan aquí. <b>Tu empresa puede pagarte más.</b> Trabajando serían ${eur(r.entero)}.` : `Trabajando serían ${eur(r.entero)}. <b>Cobras ${eur(Math.round(r.entero) - Math.round(r.total))} menos.</b>`}`;
    if (r.total - r.entero > 0.5 && !auto) $("#frente").innerHTML = `en total, por ${d} de baja. <b>Sale más que trabajando (${eur(r.entero)}). Revisa los datos de tu convenio.</b>`;
    // en bajas largas, lo que cobras cada mes completo cuando ya no cambia nada
    const fijo = Math.max(causa === "laboral" ? 2 : 21, mejora ? desde : 0);
    if (dias >= fijo + 30)
      $("#frente").innerHTML += ` Desde el día ${fijo} son${soloLey ? ", como mínimo," : ""} unos <b>${eur(0.75 * Math.min(base, TOPE) + 30 * extraDia({ quien, causa, base, dias, mejora }, fijo))} cada mes</b>.`;
    $("#nota-mejora").hidden = !conDatos;
    $("#nota-mejora").innerHTML = !mejora
      ? "<b>Te falta un número.</b> Pon cuánto te pagan y desde qué día. Mientras, aquí ves lo mínimo que manda la ley."
      : `<b>Esta cuenta usa los números que has puesto tú.</b> Algunos convenios tienen normas especiales, y entonces puede salir otra cifra. Lo mínimo que manda la ley son <b>${eur(r.ley)}</b>.`;
    const filas = r.tramos.map((t) => ({ t: t.de === t.a ? `Día ${t.de}` : `Días ${t.de} a ${t.a}`, p: t.pct, e: t.euros, q: t.paga }));
    if (mejora) filas.push({ t: "Lo que pone de más tu empresa", p: null, e: r.extra, q: r.extra < 0.5 ? "Con estos números no pone nada de más." : `Desde el día ${desde}, hasta que llegues a ${pct === 1 ? "todo tu sueldo" : (pct * 10).toLocaleString("es-ES") + " € de cada 10 €"}.` });
    $("#tramos").innerHTML = filas
      .map((x) => `<div class="tramo"><b>${x.t}</b><span class="eur">${eur(x.e)}</span><small>${x.p === null ? x.q : (soloLey ? parteLey(x.p) : parte(x.p)) + (x.p && x.q ? " Paga: " + x.q[0].toLowerCase() + x.q.slice(1) + "." : "")}</small>${x.p === null ? "" : `<div class="linea"><i style="width:${x.p * 100}%"></i></div>`}</div>`)
      .join("");
    // lo que puede cambiar la cuenta: arts. 47, 171, 172, 248 y 283 de la ley
    const ojo = [];
    if (causa === "comun") ojo.push("<b>Has trabajado poco tiempo.</b> Si te has puesto malo, tienes que haber pagado a la Seguridad Social 180 días, unos 6 meses, en los últimos 5 años. Si no llegas, podrías no cobrar nada. Si es un accidente, eso no hace falta.");
    if (auto) ojo.push("<b>Debes cuotas de autónomo.</b> Para cobrar tienes que estar al día.");
    if (quien === "empleado") ojo.push(
      "<b>Trabajas media jornada o solo unos meses al año.</b> Entonces no miran un mes solo: miran hasta 3 meses.",
      "<b>Acabas de entrar en la empresa.</b> La cuenta se hace con otros días.",
      ...(causa === "comun" ? ["<b>Se te acaba el contrato estando de baja.</b> Desde ese día cobras lo mismo que te tocaría de paro."] : []),
      "<b>Ya estabas en el paro.</b> Esta cuenta no vale para ti.");
    if (causa === "comun") ojo.push('<b>Es por la regla, la menopausia, un embarazo o donar un órgano.</b> Ahí se cobra antes. <a class="enlace" href="#cero">Míralo aquí →</a>');
    $("#ojo-lista").innerHTML = ojo.map((x) => `<li>${x}</li>`).join("");
    $("#ojo-quien").textContent = auto ? "tu mutua" : quien === "hogar" ? "la mutua o a la Seguridad Social" : "tu empresa o a la mutua";
    $("#ojo-quitan").textContent = auto ? "De ahí pueden quitarte impuestos. Y la cuota de autónomo la sigues pagando tú los 60 primeros días." : "De ahí todavía te quitan los impuestos y lo que pagas a la Seguridad Social, como en tu sueldo.";
    const avisos = [];
    if (quien === "hogar") avisos.push(`Desde el día ${causa === "laboral" ? 2 : 9} el dinero no llega con tu sueldo: pídelo tú a la mutua o a la Seguridad Social.`);
    if (auto && dias > 60) avisos.push("Desde el día 61, la cuota de autónomo te la paga la mutua.");
    if (r.topado) avisos.push(`Hay un tope: aunque ganes más, la cuenta se hace con ${TOPE.toLocaleString("es-ES", { minimumFractionDigits: 2, useGrouping: "always" })} € al mes.`);
    if (quien === "empleado" && dias > 180) avisos.push("Si tu empresa tiene menos de 10 trabajadores, a los 6 meses puede dejar de adelantarte el dinero. Entonces lo pides a la mutua o a la Seguridad Social.");
    if (dias >= 365) avisos.push("Al llegar a un año, la Seguridad Social decide si sigues de baja. Lo máximo es año y medio (545 días).");
    if (+$("#dias").value > MAX_DIAS) avisos.push("La cuenta se para en 545 días, que es lo máximo que dura una baja.");
    $("#aviso").textContent = avisos.join(" ");
    $("#aviso").hidden = !avisos.length;
  }

  $("#rapidos").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { $("#dias").value = b.dataset.dias; pintar(); } });
  $("#dias").addEventListener("change", (e) => { if (+e.target.value > MAX_DIAS) e.target.value = MAX_DIAS; });
  $("#calc").addEventListener("input", pintar);
  $("#calc").addEventListener("submit", (e) => e.preventDefault());
  addEventListener("resize", repartir);
  $("#dia-antes").addEventListener("click", () => { pagina--; pintarDiario(); });
  $("#dia-luego").addEventListener("click", () => { pagina++; pintarDiario(); });
  pintar();

  // provincias del formulario «No encuentro mi trabajo»
  const PROVINCIAS = "A Coruña,Albacete,Alicante,Almería,Araba/Álava,Asturias,Ávila,Badajoz,Barcelona,Bizkaia,Burgos,Cáceres,Cádiz,Cantabria,Castellón,Ceuta,Ciudad Real,Córdoba,Cuenca,Gipuzkoa,Girona,Granada,Guadalajara,Huelva,Huesca,Illes Balears,Jaén,La Rioja,Las Palmas,León,Lleida,Lugo,Madrid,Málaga,Melilla,Murcia,Navarra,Ourense,Palencia,Pontevedra,Salamanca,Santa Cruz de Tenerife,Segovia,Sevilla,Soria,Tarragona,Teruel,Toledo,Valencia,Valladolid,Zamora,Zaragoza".split(","), sinA = (p) => p.replace("A Coruña", "Coruña");
  $("#falta-provincia").innerHTML = '<option value="">Elige tu provincia</option>' + PROVINCIAS.sort((a, b) => sinA(a).localeCompare(sinA(b), "es")).map((p) => `<option>${p}</option>`).join("");

  // «No encuentro mi trabajo»: abre el formulario; al enviarlo, va a Brevo y nos llega un correo
  $("#no-encuentro").addEventListener("click", () => {
    $("#trabajo").value = "otro";
    $("#trabajo").dispatchEvent(new Event("change", { bubbles: true }));
    $("#trabajo").dispatchEvent(new Event("input", { bubbles: true }));
    $("#falta-trabajo").focus();
  });
  $("#calc").addEventListener("input", (e) => { // si falta el convenio de su provincia, sale ya relleno
    if (e.target.id !== "trabajo" && e.target.id !== "provincia") return;
    const id = $("#trabajo").value, prov = $("#provincia").value.split(":")[0];
    if (id && id !== "otro" && !$("#caja-correo").hidden) $("#falta-trabajo").value = CONVENIOS.find((x) => x.id === id)?.nombre || "";
    if (id === "otro" && CONVENIOS.some((x) => x.nombre === $("#falta-trabajo").value)) $("#falta-trabajo").value = "";
    if (prov && [...$("#falta-provincia").options].some((o) => o.value === prov)) $("#falta-provincia").value = prov;
  });
  $("#falta-enviar").addEventListener("click", () => {
    const t = $("#falta-trabajo"), p = $("#falta-provincia"), c = $("#falta-email"), msg = $("#falta-msg");
    const mal = !t.value.trim() ? [t, "Te falta decir en qué trabajas."] : !p.value ? [p, "Te falta elegir tu provincia."] : !c.value.trim() || !c.checkValidity() ? [c, "Escribe bien tu correo, para poder contestarte."] : 0;
    if (mal) { msg.textContent = mal[1]; msg.className = "ayuda mal"; mal[0].focus(); return; }
    const boton = $("#falta-enviar");
    boton.disabled = true; boton.textContent = "Un momento…"; msg.className = "ayuda"; msg.textContent = "";
    mandarBrevo(FORMULARIO.trabajos, { EMAIL: c.value.trim(), TRABAJO: t.value.trim(), PROVINCIA: p.value }).then(() => {
      msg.className = "ayuda hecho";
      msg.innerHTML = "<b>Recibido.</b> Buscamos tu convenio y te contestamos a <b></b>. Mira también en spam.";
      msg.lastElementChild.append(...c.value.trim().split(/(?=@)/).flatMap((x) => [x, document.createElement("wbr")])); // si no cabe, se parte por la @
      boton.textContent = "Enviado ✓"; // apagado hasta que cambie algo: que no se mande varias veces
    }, () => {
      msg.className = "ayuda mal";
      msg.innerHTML = `No ha funcionado. Prueba otra vez, o escríbenos a ${CORREO.replace("@", "<wbr>@")}`;
      boton.disabled = false; boton.textContent = "Enviar";
    });
  });
  $("#caja-correo").addEventListener("input", () => { $("#falta-enviar").disabled = false; $("#falta-enviar").textContent = "Enviar"; });

  // el correo sale empezado con el oficio y la provincia que ya ha puesto
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-correo]");
    if (!a) return;
    const id = $("#trabajo").value;
    const c = CONVENIOS.find((x) => x.id === id);
    const texto = `Hola. No encuentro mi convenio en vuestra web.\r\n\r\nTrabajo de: ${c ? c.nombre : ""}\r\nProvincia: ${POR_PROVINCIA[id] ? $("#provincia").value : ""}\r\nNombre del convenio, si lo sé: \r\n`;
    a.href = `mailto:${CORREO}?subject=${encodeURIComponent("No encuentro mi convenio")}&body=${encodeURIComponent(texto)}`;
  });
  // botón de la ficha que lleva a elegir la provincia
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-provincia]")) return;
    $("#provincia").scrollIntoView({ block: "center" });
    $("#provincia").focus({ preventScroll: true });
  });

  // botones que llevan a la pregunta 6 ya abierta
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-poner]")) return;
    const f = $("#calc");
    f.quien.value = "empleado";
    f.convenio.value = "si";
    pintar();
    $("#caja-convenio").scrollIntoView({ block: "start" });
    $("#pct-1").focus({ preventScroll: true });
  });
  for (const [boton, caja] of [["#copiar", "#texto-carta"], ["#copiar-convenio", "#texto-convenio"], ["#copiar-correo", "#correo"]]) $(boton).addEventListener("click", async (e) => {
    const texto = $(caja).textContent;
    const antes = e.target.dataset.texto || (e.target.dataset.texto = e.target.textContent);
    try {
      await navigator.clipboard.writeText(texto);
      e.target.textContent = "Copiado";
    } catch {
      getSelection().selectAllChildren($(caja));
      e.target.textContent = "Seleccionado: cópialo";
    }
    setTimeout(() => (e.target.textContent = antes), 2500);
  });

  // calendario de 30 días: cuanto más llena la casilla, más cobras
  $("#cal").innerHTML = Array.from({ length: 30 }, (_, i) => i + 1)
    .map((d) => `<span style="--p:${d < 4 ? 0 : d < 21 ? 60 : 75}%">${d}</span>`).join("");

  // enlaces directos a una pregunta: baja.html#cien
  // preguntas: 3 a la vista y un botón para las demás
  const resto = [...document.querySelectorAll("#preguntas > details")].slice(3), masP = $("#mas-preguntas");
  const verResto = (si) => { resto.forEach((d) => { d.hidden = !si; }); masP.textContent = si ? "Muestra menos" : "Muestra más"; masP.setAttribute("aria-expanded", si); };
  masP.hidden = false; verResto(false);
  masP.addEventListener("click", () => {
    const si = masP.getAttribute("aria-expanded") !== "true";
    verResto(si);
    if (!si) masP.scrollIntoView({ block: "center" }); // al cerrar, la página encoge: que no se pierda
  });

  const abrir = () => {
    const d = location.hash && document.getElementById(location.hash.slice(1));
    if (!d || d.tagName !== "DETAILS") return;
    if (d.hidden) { verResto(true); d.scrollIntoView(); }
    d.open = true;
  };
  addEventListener("hashchange", abrir);
  abrir();
}
