// Convenios de hostelería, leídos en su boletín oficial (leídos el 18/12/2026 y releídos uno a uno el 19/12/2026).
// NO añadir ni cambiar ninguno sin leer el artículo de incapacidad temporal y el de vigencia.
// fin: fecha final que pone el convenio · sigue: su propio texto dice que se aplica hasta que haya otro nuevo
// duda: la fecha ya pasó y el texto no aclara si continúa
const CATALUNA = {
  art: "45", fin: "2028-12-31", url: "https://portaldogc.gencat.cat/utilsEADOP/PDF/9630/2141956.pdf",
  comun: ["Días 1 a 15: solo lo que marca la ley.", "Días 16 a 30: hasta el 80 % del sueldo.", "Desde el día 31: hasta el 100 %, durante 12 meses como mucho.", "Si te ingresan o te operan y necesitas reposo en casa: el 100 % desde el primer día.", "Tienes que llevar 180 días en la empresa, salvo en algunos casos, como un ingreso de 4 días o más."],
  laboral: ["El 100 % de tu sueldo desde el primer día, durante 12 meses como mucho."],
};
const HOSTELERIA = {
  "Alicante": {
    art: "40", fin: "2026-12-31", url: "https://www.dip-alicante.es/bop2/pdftotal/2023/10/18_200/2023_008879.pdf",
    comun: ["Días 1 a 3: el 50 % del sueldo que marca el convenio.", "Después: un extra del 25 % de ese sueldo, además de lo que marca la ley, hasta 12 meses.", "Si contratan a alguien para sustituirte, el extra se acaba. Los 3 primeros días sí te los pagan."],
    laboral: ["Un extra del 25 % del sueldo que marca el convenio, además de lo que marca la ley, hasta 12 meses."],
  },
  "Almería": {
    art: "43", fin: "2025-12-31", sigue: true, url: "https://app.dipalme.org/bop/services/manager/edicto/2025/1527/anuncio.pdf",
    comun: ["Desde el día 10: la empresa pone lo que falta para llegar al 100 % del sueldo base más la antigüedad, hasta el mes 14.", "Si te operan: desde el primer día.", "Para volver a tener este extra deben pasar 6 meses desde tu última alta."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo base más la antigüedad, desde el primer día hasta el alta.", "Para volver a tener este extra deben pasar 6 meses desde tu última alta."],
  },
  "Asturias": {
    art: "33", fin: "2027-12-31", sigue: true, url: "https://www.asturias.es/bopa/2023/03/21/2023-02029.pdf",
    comun: ["Desde el día 30: la empresa pone lo que falta para llegar al 100 % de tu sueldo real.", "Si te ingresan o te operan: el 100 % los días de hospital. Si el ingreso dura 15 días o más, desde el primer día de la baja."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo real, desde el primer día."],
  },
  "Barcelona": CATALUNA,
  "Bizkaia": {
    art: "27", fin: "2027-12-31", sigue: true, url: "https://www.bizkaia.eus/lehendakaritza/Bao_bob/2025/04/30/III-74_cas.pdf",
    comun: ["Si la enfermedad dura más de 30 días: el 100 % de tu sueldo, contado desde el primer día.", "Si dura 30 días o menos, ese artículo no dice que haya extra.", "Si te ingresan: el 100 % desde el primer día.", "El artículo no habla de los accidentes fuera del trabajo.", "Si trabajas en comedores o catering para colectividades, hay otro convenio: este no te vale."],
    laboral: ["El 100 % de tu sueldo real desde el primer día.", "Si trabajas en comedores o catering para colectividades, hay otro convenio: este no te vale."],
  },
  "Cádiz": {
    art: "28", fin: "2028-12-31", sigue: true, url: "https://www.bopcadiz.es/export/sites/default/.boletines_pdf/2025/08_agosto/BOP153_12-08-25.pdf",
    comun: ["Desde el día 4: un extra del 25 % de tu última base de cotización, además de lo que marca la ley, hasta 18 meses.", "El artículo no dice que haya extra los 3 primeros días."],
    laboral: ["Un extra del 25 % de tu última base de cotización, además de lo que marca la ley, desde el primer día."],
  },
  "Córdoba": {
    art: "53", fin: "2026-12-31", sigue: true, url: "https://bop.dipucordoba.es/visor-pdf/04-10-2024/BOP-A-2024-3899.pdf",
    comun: ["Desde el día 60: la empresa pone lo que falta para llegar al 100 % del sueldo. Solo si llevas más de 6 meses en la empresa y no te han sustituido.", "Si te ingresan o te operan: el 100 % desde el primer día."],
    laboral: ["El 100 % de tu sueldo mensual desde el primer día hasta el final."],
  },
  "A Coruña": {
    art: "24", fin: "2029-12-31", url: "https://bop.dacoruna.gal/bopportal/publicado/2026/11/02/2026_0000007007.pdf",
    comun: ["Primera baja del año: el 100 % del sueldo desde el primer día.", "Si la baja dura más de 10 días: también el 100 % desde el primer día.", "Segunda baja o siguientes, si duran menos de 11 días: los 3 primeros no se pagan. Desde el día 4, el 100 %.", "Dura 12 meses como mucho. No cuenta el plus de transporte."],
    laboral: ["El 100 % del sueldo desde el primer día, durante 12 meses. No cuenta el plus de transporte."],
  },
  "Girona": CATALUNA,
  "Granada": {
    art: "28", fin: "2028-12-31", sigue: true, url: "https://bop.dipgra.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1792364424494-final-1d6a54.pdf",
    comun: ["Días 1 a 7: el 75 % de lo que venías cobrando.", "Desde el día 8: el 100 %.", "Si te ingresan o te operan: el 100 % desde el primer día."],
    laboral: ["El 100 % de lo que venías cobrando, desde el primer día."],
  },
  "Illes Balears": {
    art: "36", fin: "2028-03-31", url: "https://www.caib.es/eboibfront/pdf/es/2025/104/1197520",
    comun: ["Desde el día 4: la empresa pone lo que falta para llegar al 100 % del sueldo base del convenio, hasta 12 meses.", "Los 3 primeros días te los paga una vez cada 12 meses. No vale en las bajas por regla."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo base del convenio, desde el primer día y hasta 12 meses."],
  },
  "Las Palmas": {
    art: "28", fin: "2025-12-31", sigue: true, url: "https://www.boplaspalmas.net/boletines/2023/3-2-23/3-2-23.pdf",
    comun: ["Hasta el 100 % del sueldo de las tablas del convenio, también los 3 primeros días. Solo si llevas 6 meses en la empresa y no te sustituyen.", "Si la baja dura menos de 15 días, solo si no tuviste otra por enfermedad o accidente fuera del trabajo en los 12 meses de antes.", "Dura 12 meses como mucho.", "Si es un cáncer y se lo dices a la empresa, se trata como un accidente de trabajo.", "Avisa a la empresa cuanto antes: si no, puede no pagarte el extra de esos días."],
    laboral: ["Hasta el 100 % del sueldo de las tablas del convenio, durante 12 meses como mucho. Solo si llevas 6 meses en la empresa y no te sustituyen."],
  },
  "Lleida": {
    art: "47", fin: "2026-06-30", sigue: true, url: "https://ebop.diputaciolleida.cat/aplicacions/bop/bopV1/fitxers/pdf/2024/130/202413005578.pdf",
    comun: ["Días 1 a 15: solo lo que marca la ley.", "Días 16 a 30: el 80 % del sueldo.", "Desde el día 31: el 100 %, durante 12 meses como mucho.", "Si te ingresan: el 100 % desde el primer día."],
    laboral: ["El 100 % de tu sueldo desde el primer día, durante 12 meses como mucho."],
  },
  "Madrid: bares y restaurantes": {
    art: "39", fin: "2025-12-31", duda: true, url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2024/04/06/BOCM-20240406-2.PDF",
    comun: ["Primera baja del año por enfermedad: hasta el 100 % del sueldo desde el primer día.", "Segunda baja o siguientes: desde el día 4. Los 3 primeros no tienen extra.", "Si te ingresan, te operan o es un accidente: desde el primer día.", "Dura 18 meses como mucho. Si te niegas a la revisión médica de la mutua, la empresa no está obligada a pagar el extra."],
    laboral: ["Hasta el 100 % del sueldo desde el primer día, durante 18 meses como mucho.", "Si te niegas a la revisión médica de la mutua, la empresa no está obligada a pagar el extra."],
  },
  "Madrid: hoteles y sus restaurantes": {
    art: "34", fin: "2028-12-31", sigue: true, url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/05/23/BOCM-20260523-1.PDF",
    comun: ["Días 1 a 3: no se pagan.", "Desde el día 4: el 100 % del sueldo, durante 18 meses como mucho.", "Desde la tercera baja del año: no se pagan los 4 primeros días.", "Si te ingresan o te operan: el 100 % desde el primer día."],
    laboral: ["El 100 % del sueldo desde el primer día, durante 18 meses como mucho."],
  },
  "Murcia": {
    art: "36", fin: "2025-12-31", duda: true, url: "https://www.borm.es/services/anuncio/ano/2023/numero/4258/pdf?id=820557",
    comun: ["Primera baja del año: la empresa pone lo que falta para llegar al 100 % de tu base de cotización.", "Segunda baja o siguientes: no hay extra.", "Si te ingresan o te operan: sí lo hay, aunque no sea la primera."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base de cotización, hasta el final de la baja."],
  },
  "Pontevedra": {
    art: "37", fin: "2025-12-31", sigue: true, url: "https://boppo.depo.gal/web/boppo/detalle/-/boppo/2025/10/31/2025071494/an.bop.PONTEVEDRA.20251031.2025071494.pdf",
    comun: ["Primera baja: hasta el 100 % del sueldo desde el primer día.", "Otra baja en los 12 meses siguientes: hasta el 80 % desde el día 4. Si te ingresan o te operan, es distinto.", "Tienes que haber pasado el periodo de prueba y haber cotizado 180 días en los últimos 5 años."],
    laboral: ["Hasta el 100 % del sueldo desde el primer día, durante 18 meses como mucho."],
  },
  "Santa Cruz de Tenerife": {
    art: "30", fin: "2028-06-30", sigue: true, url: "https://www.bopsantacruzdetenerife.es/boletines/2025/22-12-25/22-12-25.pdf",
    comun: ["Hasta el 100 % de tu base de cotización, durante 12 meses como mucho. Solo si llevas 12 meses en la empresa.", "Si te sustituyen: los 3 primeros días, el 100 %. Desde que te sustituyen y hasta el día 30, lo que marca la ley. Desde el día 31, otra vez el 100 %.", "Si te ingresan más de 24 horas o es un cáncer: hasta el 100 %, durante 12 meses como mucho."],
    laboral: ["Hasta el 100 % de tu base de cotización, durante 12 meses como mucho. Da igual el tiempo que lleves o que te sustituyan."],
  },
  "Sevilla": {
    art: "22", fin: "2028-12-31", sigue: true, url: "https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1748559753418-final-4f322455-1.pdf",
    comun: ["Si llevas 6 meses o más: la empresa pone lo que falta para llegar al 100 % del sueldo base, durante 12 meses como mucho.", "Si llevas entre 1 y 6 meses: lo mismo, pero desde el día 21.", "Si contratan a alguien para sustituirte, no hay extra. Solo lo hay, desde el día 8 y durante un mes, si llevas más de 10 años."],
    laboral: ["Si llevas 6 meses o más: la empresa pone lo que falta para llegar al 100 % del sueldo base, durante 12 meses como mucho.", "Si llevas entre 1 y 6 meses: lo mismo, pero desde el día 21.", "Si contratan a alguien para sustituirte, no hay extra. Solo lo hay, desde el día 8 y durante un mes, si llevas más de 10 años."],
  },
  "Tarragona": CATALUNA,
  "Zaragoza": {
    art: "53", fin: "2025-12-31", sigue: true, url: "https://boletin.dpz.es/BOPZ/UploadServlet?ruta=Boletines%5C2024%5C84%5Cbop.pdf",
    comun: ["Días 1 a 20: la empresa pone lo que falta para llegar al 85 % de tu sueldo real.", "Desde el día 21: hasta el 100 %, durante 18 meses como mucho."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo real, desde el primer día."],
  },
  // sin cifra, con su motivo
  "Málaga": { motivo: "No hemos podido abrir el texto en su boletín oficial." },
  "Valencia": { motivo: "Se ha anunciado un convenio nuevo que cambia las bajas, pero el 18/12/2026 todavía no salía en el boletín oficial." },
};
// el resto de provincias salen en la lista, pero sin datos
["Álava", "Albacete", "Ávila", "Badajoz", "Burgos", "Cáceres", "Cantabria", "Castellón", "Ceuta", "Ciudad Real", "Cuenca", "Gipuzkoa", "Guadalajara", "Huelva", "Huesca", "Jaén", "León", "La Rioja", "Lugo", "Melilla", "Navarra", "Ourense", "Palencia", "Salamanca", "Segovia", "Soria", "Teruel", "Toledo", "Valladolid", "Zamora"]
  .forEach((p) => { HOSTELERIA[p] = { motivo: "Todavía no hemos leído el convenio de esta provincia." }; });
if (typeof module !== "undefined") module.exports = { HOSTELERIA };
