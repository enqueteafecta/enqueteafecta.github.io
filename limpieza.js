// Convenios de limpieza de edificios y locales, leídos en su boletín oficial (leídos el 18/12/2026 y releídos uno a uno el 19/12/2026).
// NO añadir ni cambiar ninguno sin leer el artículo de bajas y el de vigencia.
// fin, sigue, duda: igual que en hosteleria.js · entero: el enlace abre el boletín entero · pesa: aviso si el fichero es muy grande · plazo: cuánto tiempo sigue valiendo después de fin, si el convenio pone un tope · copia: copia del boletín en la web de un sindicato
const LIMPIEZA_CATALUNA = {
  art: "51", fin: "2025-12-31", sigue: true, copia: true, url: "http://www.ugtcatalunya.cat/FESMC/download/convenis_col%C2%B7lectius/neteja_i_serveis_a_la_societat/neteja/convenio-limpieza-2022-2025.pdf",
  comun: ["Primera baja del año: los 3 primeros días, el 50 % de tu base.", "Segunda baja del año: un solo día al 50 %.", "Si te ingresan en el hospital: hasta el 100 % de tu base. Cuentan los días de hospital y otros tantos para recuperarte, 35 en total como mucho.", "Para los demás días, ese artículo no pone extra si es una enfermedad."],
  laboral: ["Desde el día 3 y durante 68 días más: la empresa pone lo que falta para llegar al 100 % de tu base.", "Si te ingresan en el hospital: el 100 % desde el primer día que estés ingresado."],
};
const LIMPIEZA = {
  "Álava": {
    art: "26", fin: "2029-12-31", sigue: true, url: "https://www.araba.eus/botha/Boletines/2026/072/2026_072_01846_C.pdf",
    comun: ["Días 1 a 20 de una enfermedad: el 80 % de tu sueldo.", "Días 21 a 180: el 100 %.", "Si te ingresan y pasas al menos una noche en el hospital: el 100 % mientras estés ingresado.", "Si es un accidente fuera del trabajo, ese artículo solo habla de los días de hospital."],
    laboral: ["Si es un accidente de trabajo: el 100 % de tu sueldo desde el primer día, durante 210 días como mucho."],
  },
  "Albacete": {
    art: "35", fin: "2026-12-31", sigue: true, url: "https://www.dipualba.es/bop/ficheros/2025/30/BOP%2030-25-P-6.PDF",
    comun: ["Días 4 a 35: hasta el 85 % de tu base.", "Desde el día 36: hasta el 100 %.", "Si es una enfermedad y la baja dura más de 20 días: el 85 % cuenta desde el primer día.", "Si te ingresan: el 100 % mientras estés en el hospital. Si te operan: el 100 % desde el primer día de la baja."],
    laboral: ["Si es un accidente de trabajo: la empresa pone lo que falta para llegar al 100 % de tu base, desde el primer día."],
  },
  "Asturias": {
    art: "32", fin: "2027-12-31", sigue: true, url: "https://www.asturias.es/bopa/2026/06/29/2026-05246.pdf",
    comun: ["Si te ingresan o te operan: hasta el 100 % de tu sueldo, desde que entras en el hospital hasta que te dan el alta.", "En las demás enfermedades, ese artículo no pone extra."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, desde el principio y toda la baja."],
  },
  "Badajoz": {
    art: "25", fin: "2027-12-31", sigue: true, entero: true, url: "https://doe.juntaex.es/pdfs/doe/2026/320o/320o.pdf",
    comun: ["Primera baja del año: desde el día 13, hasta el 100 % de tu sueldo.", "Segunda baja y las siguientes: desde el día 16, hasta el 100 %, durante 100 días como mucho.", "Si en la primera baja te ingresan o te operan: el 100 % desde el primer día.", "El plus de convenio no cuenta."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, desde el primer día hasta el alta. El plus de convenio no cuenta."],
  },
  "Burgos": {
    art: "21", fin: "2025-12-31", sigue: true, url: "http://bopbur.diputaciondeburgos.es/sites/default/files/private/publicado/bopbur-2023-072/bopbur-2023-072-anuncio-202302088.pdf",
    comun: ["Días 1 a 15: hasta el 100 % de tu base. Solo tienes 15 días así al año.", "Días 16 a 20: solo lo que marca la ley.", "Desde el día 21: hasta el 100 % de tu base.", "Si pasas más de 3 días en el hospital: el 100 % desde el primer día de la baja."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base, desde el primer día."],
  },
  "Barcelona": LIMPIEZA_CATALUNA,
  "Cáceres": {
    art: "17", fin: "2028-12-31", url: "https://doe.juntaex.es/pdfs/doe/2026/1480o/26061976.pdf",
    comun: ["Si la baja dura menos de 7 días: no hay extra.", "Si dura 7 días o más, cuenta desde el primer día: hasta el 95 % de tu sueldo en la primera baja del año y hasta el 90 % en las siguientes.", "Si te ingresan en el hospital: el 100 % mientras estés ingresado y hasta 60 días después."],
    laboral: ["Si es un accidente de trabajo: la empresa pone lo que falta para llegar al 100 % de tu sueldo, desde el primer día."],
  },
  "Cádiz": {
    art: "11", fin: "2027-12-31", sigue: true, entero: true, url: "https://www.bopcadiz.es/export/sites/default/.boletines_pdf/2025/08_agosto/BOP152_11-08-25.pdf",
    comun: ["Si te ingresan en el hospital: el 100 % de tu base desde el primer día, también mientras te recuperas fuera.", "En las demás enfermedades, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo: el 100 % de tu base desde el primer día."],
  },
  "Cantabria": {
    art: "43", fin: "2028-12-31", sigue: true, url: "https://boc.cantabria.es/boces/verAnuncioAction.do?idAnuBlob=424507",
    comun: ["Si no has tenido otra baja en el último año: hasta el 100 % de tu base desde el primer día. Las bajas por accidente de trabajo no cuentan.", "Si ya tuviste otra: hasta el 100 % desde el día 6.", "Si te ingresan: el 100 % mientras estés en el hospital."],
    laboral: ["Si es un accidente de trabajo: la empresa pone lo que falta para llegar al 100 % de tu base, desde el primer día."],
  },
  "Ciudad Real": {
    art: "26", fin: "2026-12-31", sigue: true, url: "https://se1.dipucr.es:4443/SIGEM_BuscadorDocsWeb/getDocument.do?entidad=005&doc=6002970",
    comun: ["Enfermedad: desde el día 7, el 100 % del sueldo base y la antigüedad.", "Enfermedad grave, como cáncer, tumor o infarto: el 100 % de tu sueldo real desde el primer día.", "Accidente fuera del trabajo: el 100 % del sueldo base y la antigüedad desde el primer día. No vale si fue haciendo deporte o si conducías y diste positivo en alcohol."],
    laboral: ["El 100 % de tu sueldo real desde el primer día."],
  },
  "Córdoba": {
    art: "40", fin: "2026-12-31", url: "https://bop.dipucordoba.es/visor-pdf/16-07-2025/BOP-A-2025-2403.pdf",
    comun: ["Desde el día 16 y durante 3 meses como mucho: hasta el 100 % del sueldo base, la antigüedad y las pagas extra.", "Si te ingresan: el 100 % desde que entras en el hospital hasta que acabe la baja.", "Si en todo el año no pasas de 20 días de baja: también te completan el 100 %."],
    laboral: ["Si es un accidente de trabajo: hasta el 100 % del sueldo base, la antigüedad y las pagas extra, desde el primer día."],
  },
  "Girona": LIMPIEZA_CATALUNA,
  "Granada: hospitales y centros sanitarios": {
    art: "29", fin: "2029-12-31", sigue: true, url: "https://bop.dipgra.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1785970837052-final-7c63a0ba.pdf",
    comun: ["El 100 % de lo que cobras normalmente, durante 545 días como mucho.", "El plus de rendimiento tiene sus propias reglas."],
    laboral: ["El 100 % de lo que cobras normalmente, durante 545 días como mucho.", "El plus de rendimiento tiene sus propias reglas."],
  },
  "Granada: los demás sitios": {
    art: "12", fin: "2027-12-31", sigue: true, url: "https://bop.dipgra.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1785970831147-final-4d7ddfdc.pdf",
    comun: ["El 100 % de lo que cobras normalmente.", "La empresa puede mandarte a una revisión médica. Si te niegas, te puede quitar el extra. Si te ingresan en el hospital, no hace falta esa revisión."],
    laboral: ["El 100 % de lo que cobras normalmente."],
  },
  "Guadalajara": {
    art: "39", artLaboral: "37", fin: "2026-12-31", sigue: true, url: "https://boletin.dguadalajara.es/boletin/pdf/pdf2023_3698.pdf",
    comun: ["Días 5 a 120: hasta el 100 % del sueldo base y la antigüedad.", "Si te operan: el 100 % desde la operación hasta que salgas del hospital (artículo 38)."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo base, la antigüedad, la parte de las pagas extra y los pluses fijos, desde el primer día."],
  },
  "Illes Balears": {
    art: "39", fin: "2026-12-31", copia: true, url: "https://habitat.ccoo.es/4cb6f568374b68988ab148cd46f4c673000072.pdf",
    comun: ["Enfermedad: desde el día 30, hasta el 100 % de tu base, durante 18 meses como mucho.", "Si es una enfermedad y te ingresan o te operan: el 100 % toda la baja."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base."],
  },
  "Lleida": LIMPIEZA_CATALUNA,
  "Lugo": {
    art: "28", fin: "2026-12-31", sigue: true, entero: true, url: "https://deputacionlugo.gal/sites/deputacionlugo.org/files/2024-05/13-05-2024%20spa.pdf",
    comun: ["Si te ingresan: el 100 % del sueldo de convenio y la antigüedad mientras estés en el hospital.", "Si te operan y pasas allí 48 horas o más: también mientras te recuperas, 120 días como mucho.", "En las demás enfermedades, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo, también yendo o volviendo: el 100 % del sueldo de convenio y la antigüedad, desde el primer día y toda la baja."],
  },
  "Madrid": {
    art: "44", artLaboral: "42", fin: "2028-12-31", sigue: true, url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/12/05/BOCM-20261205-2.PDF",
    comun: ["Desde el día 4: hasta el 100 % del sueldo base, la antigüedad y el plus de convenio. Vale para todas las bajas del año.", "Los 3 primeros días: te los pagan en la primera baja del año.", "Si te operan o te ingresan: hasta el 100 %, desde ese momento hasta el alta (artículo 43).", "Para cobrar el extra tienes que tener derecho a la paga de la Seguridad Social."],
    laboral: ["Si es un accidente de trabajo: hasta el 100 % del sueldo base, la antigüedad y el plus de convenio. También el de noche, si lo cobras."],
  },
  "Melilla": {
    art: "28", fin: "2027-12-31", entero: true, url: "https://bomemelilla.es/bome/descargar/BOME-B-2024-6187.pdf",
    comun: ["Enfermedad: los 3 primeros días te pagan el 100 % de tu sueldo, una sola vez al año.", "Si te ingresan: el 100 % solo los días que estés en el hospital.", "Para los demás días, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo: hasta el 100 % de tu base, desde el primer día."],
  },
  "Murcia": {
    art: "33", fin: "2027-12-31", url: "https://www.borm.es/services/anuncio/ano/2024/numero/4559/pdf?id=830159",
    comun: ["Días 1 a 20 de una enfermedad: hasta el 80 % de tu base.", "Desde el día 21: hasta el 100 %.", "Si te ingresan o te operan: hasta el 100 % hasta el final de la baja."],
    laboral: ["Si es un accidente de trabajo: la empresa pone lo que falta para llegar al 100 % de tu base, hasta el final de la baja."],
  },
  "Navarra": {
    art: "17", artLaboral: "18", fin: "2027-12-31", sigue: true, url: "https://bon.navarra.es/es/anuncio/-/texto/2025/65/11",
    comun: ["Primera y segunda baja del año: hasta el 100 % del sueldo base, el plus de convenio y la antigüedad los días 1 a 10. Del día 11 al 45, hasta el 75 %.", "Del día 46 al 180: hasta el 100 %, en la primera baja del año que sea así de larga.", "Si te ingresan: el 100 % de tu base mientras estés en el hospital.", "Si es cáncer: el 100 % de tu base desde el día 91 hasta el final."],
    laboral: ["El 100 % de tu base desde el primer día."],
  },
  "Palencia": {
    art: "29", fin: "2029-12-31", sigue: true, entero: true, url: "https://www.diputaciondepalencia.es/system/files/bop/2026/20260911-bop-109-Ordinario.pdf",
    comun: ["La empresa pone lo que falta para llegar al 100 % de tu base del mes anterior, desde el primer día.", "Si no vas a la revisión médica de la empresa sin un buen motivo, te puede quitar el extra."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base del mes anterior, desde el primer día.", "Si no vas a la revisión médica de la empresa sin un buen motivo, te puede quitar el extra."],
  },
  "Santa Cruz de Tenerife": {
    art: "45", fin: "2023-12-31", sigue: true, entero: true, url: "https://www.bopsantacruzdetenerife.es/boletines/2023/18-9-23/18-9-23.pdf",
    comun: ["Primera baja del año por enfermedad: desde el día 31, hasta el 80 % de tu sueldo.", "Segunda baja y las siguientes: lo que marca la ley.", "Además, el 50 % de tu sueldo durante 4 días al año como mucho.", "Si es una enfermedad y te ingresan o te operan: hasta el 100 %, durante 18 meses como mucho."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, desde el primer día y durante 12 meses como mucho."],
  },
  "Sevilla": {
    art: "35", fin: "2027-12-31", url: "https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1756076441358-final-18c06212-2.pdf",
    comun: ["Si pasas 48 horas o más en el hospital: el 100 % de tu sueldo desde que te ingresan, solo en los 60 primeros días de baja.", "En las demás enfermedades, ese artículo no pone extra."],
    laboral: ["El 100 % de tu sueldo desde el primer día y toda la baja."],
  },
  "Tarragona": {
    ...LIMPIEZA_CATALUNA,
    comun: ["Los 3 primeros días: el 50 % de tu sueldo. Solo tienes 3 días así al año.", "Si es una enfermedad y te ingresan: el 100 % del sueldo base y la antigüedad, desde que entras en el hospital hasta que te recuperes y te den el alta.", "Para los demás días, ese artículo no pone extra."],
    laboral: ["El 100 % del sueldo base y la antigüedad hasta que te den el alta."],
  },
  "Teruel": {
    art: "24", fin: "2026-12-31", sigue: true, url: "https://236ws.dpteruel.es/dpt/bopt.nsf/0/4A2A6DD5E18FB6D6C1258AC8003C6571",
    comun: ["Los 3 primeros días: la empresa te paga el 50 % de tu sueldo real.", "Para los demás días, ese artículo no pone extra."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo real, toda la baja."],
  },
  "Toledo": {
    art: "36", fin: "2026-12-31", sigue: true, entero: true, url: "https://bop.diputoledo.es/webEbop/DocGet?bop=215&insert_year=2023&publication_date=10112023&anexo=0",
    comun: ["Desde el día 3: hasta el 100 % de tu base.", "Si es la primera baja del año y dura más de 35 días: el 100 % cuenta desde el primer día.", "Si te ingresan o te operan: el 100 % desde el primer día."],
    laboral: ["Si es un accidente de trabajo: hasta el 100 % de tu base, desde el primer día."],
  },
  "Valencia": {
    art: "23", fin: "2025-12-31", sigue: true, copia: true, url: "https://stics.intersindical.org/web/attachments/article/14/CONVENIO%20SECTOR%20LIMPIEZA%20VALENCIA%202021-2025%20(BOP).pdf",
    comun: ["Los 3 primeros días: el 50 % de tu sueldo, solo en la primera baja del año.", "Desde el día 15: hasta el 100 % de tu sueldo, durante 18 meses como mucho. No cuentan el plus de festivos ni el de transporte.", "Si te ingresan o te operan: el 100 % mientras estés en el hospital y te recuperas, 45 días como mucho. Después, como las demás bajas.", "Si no vas a la revisión médica de la empresa, puedes perder el extra."],
    laboral: ["Si es un accidente de trabajo: lo que falta para llegar a todo el sueldo del convenio, desde el primer día y durante 18 meses como mucho.", "Si no vas a la revisión médica de la empresa, puedes perder el extra."],
  },
  "Zamora": {
    art: "14", fin: "2026-12-31", sigue: true, url: "https://www.diputaciondezamora.es/opencms/export/sites/dipu-zamora/servicios/BOP/.Archivos/documentos/BOP/anuncios/2023/113/202302776.pdf",
    comun: ["Días 1 a 20: el 80 % de tu base.", "Desde el día 21: el 100 %.", "Si te ingresan: el 100 % desde el primer día. Para eso tienes que haber faltado poco al trabajo: un 4 % como mucho en los últimos 6 meses."],
    laboral: ["El 100 % de tu base, toda la baja."],
  },
  "Zaragoza": {
    art: "24", fin: "2025-12-31", duda: true, url: "https://bop.dpz.es/BOPZ/obtenerContenidoEdicto.do?idEdicto=806228",
    comun: ["Días 1 a 3: la empresa te paga el 40 % de tu base.", "Días 4 a 20: el 60 %, que es lo que marca la ley.", "Días 21 a 39: lo que marca la ley.", "Desde el día 40: el 90 % de tu base, con un límite de 140 días.", "Si te ingresan: hasta el 100 % mientras estés en el hospital."],
    laboral: ["El 100 % de tu base desde el primer día."],
  },
  "Ávila": {
    art: "26", fin: "2025-12-31", sigue: true, entero: true, url: "https://www.diputacionavila.es/bops/2022/03-11-2022.pdf",
    comun: ["La empresa pone lo que falta para llegar al 100 % del sueldo de tu convenio, desde el primer día."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo de tu convenio, desde el primer día."],
  },
  "Bizkaia": {
    art: "22", fin: "2024-12-31", sigue: true, plazo: "3 años", url: "https://www.bizkaia.eus/lehendakaritza/Bao_bob/2023/02/09/III-27_cas.pdf?hash=3ff0b1230930e9394871d305c4ce8e89",
    comun: ["Días 1 a 21: hasta el 75 % de tu base, en la primera y en la segunda baja.", "Después: hasta el 75 % de tu base, en todas las bajas.", "Si la baja dura más de 70 días: el 100 % de tu sueldo, desde ese día.", "Si te operan o pasas 12 horas o más en el hospital: el 100 % de tu sueldo desde el primer día.", "El extra dura 12 meses como mucho."],
    laboral: ["Si es un accidente de trabajo: el 100 % de tu sueldo, desde el primer día y toda la baja."],
  },
  "Castellón": {
    art: "21", fin: "2028-12-31", sigue: true, entero: true, pesa: "60 MB", url: "https://bop.dipcas.es/PortalBOP/api/descargarBoletin/es/RZIe4CzXO8",
    comun: ["Los 3 primeros días: el 50 % de tu sueldo, solo en la primera baja del año.", "Si te ingresan o tienes que estar inmovilizado: hasta el 100 % de tu sueldo mientras dure eso.", "Para los demás días, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo: hasta el 100 % de tu sueldo, desde el primer día y durante 6 meses como mucho."],
  },
  "Ceuta": {
    art: "29", fin: "2029-12-31", sigue: true, entero: true, url: "https://www.ceuta.es/ceuta/component/jdownloads/finish/1979-agosto/23237-bocce-6642-11-08-2026?Itemid=534",
    comun: ["Los 4 primeros días: el 100 % de tu sueldo, una sola vez al año.", "Si es una enfermedad y te ingresan: el 100 % mientras estés en el hospital y hasta 15 días después de salir.", "Para los demás días, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo: el 100 % de tu sueldo."],
  },
  "A Coruña": {
    art: "41", fin: "2026-12-31", sigue: true, url: "https://bop.dacoruna.gal/bopportal/publicado/2026/02/26/2026_0000001079.pdf",
    comun: ["Si te ingresan o te operan: el 100 % del sueldo de convenio desde el primer día, durante 4 meses como mucho. Cuenta también el tiempo de recuperarte en casa.", "En las demás enfermedades, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo: el 100 % del sueldo de convenio desde el primer día."],
  },
  "Cuenca": {
    art: "41", fin: "2026-12-31", sigue: true, entero: true, url: "https://www.dipucuenca.es/documents/34525/758982f9-5dd5-348c-23ed-b7a843719b1f",
    comun: ["Desde el día 3: la empresa pone lo que falta para llegar al 100 % de tu sueldo.", "Si te ingresan en el hospital: el 100 % desde el primer día."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, desde el primer día."],
  },
  "Gipuzkoa": {
    art: "20", fin: "2026-12-31", sigue: true, url: "https://egoitza.gipuzkoa.eus/gao-bog/castell/bog/2024/01/10/c2309587.pdf",
    comun: ["Primera baja del año por enfermedad: hasta el 75 % de tu sueldo, los días 1 a 20.", "Segunda baja: hasta el 70 %, los días 1 a 20. Solo si el año anterior no hubo en tu empresa más faltas por enfermedad que en 2001.", "Si te ingresan: hasta el 100 % mientras estés en el hospital.", "Para los demás días, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo: hasta el 100 % de tu sueldo, mientras dure la baja.", "Para eso, la mutua te tiene que dar la baja en los 2 días de trabajo siguientes al accidente."],
  },
  "Huelva": {
    art: "23", fin: "2022-12-31", sigue: true, entero: true, url: "https://s2.diphuelva.es/portalweb/bop/boletines/20210324-1.pdf",
    comun: ["Días 1 a 20: hasta el 75 % de tu base del mes anterior.", "Desde el día 21: hasta el 100 %.", "La parte de las pagas extra no cuenta."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu base del mes anterior, desde el primer día. La parte de las pagas extra no cuenta."],
  },
  "Jaén": {
    art: "36", fin: "2025-12-31", duda: true, url: "https://bop.dipujaen.es/descargarws.dip?fechaBoletin=2024-03-26&numeroEdicto=1206&boletinSuplemento=0&ejercicioBop=2024&tipo=bop&anioExpedienteEdicto=2024",
    comun: ["El 100 % de tu sueldo desde el primer día.", "El plus de asistencia tiene sus propias reglas (artículo 7)."],
    laboral: ["El 100 % de tu sueldo desde el primer día.", "El plus de asistencia tiene sus propias reglas (artículo 7)."],
  },
  "Las Palmas": {
    art: "34", fin: "2020-12-31", sigue: true, entero: true, url: "https://www.boplaspalmas.net/boletines/2020/18-12-20/a18-12-20.pdf",
    comun: ["Desde el día 30: hasta el 80 % de tu sueldo, solo en la primera baja del año que dure más de 30 días.", "Además, si avisas a la empresa y lo justificas: el 50 % de tu sueldo, durante 4 días al año como mucho.", "Si pasas 2 días o más en el hospital: hasta el 100 %, desde el primer día y hasta que vuelvas al trabajo."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % de tu sueldo, desde el primer día."],
  },
  "León": {
    art: "14", fin: "2026-12-31", sigue: true, entero: true, url: "https://bop.dipuleon.es/export/sites/bop/publica/boletines-anteriores/.galleries/Boletines-Anteriores/2451462_20230925.pdf",
    comun: ["Primera baja del año por enfermedad: desde el día 16, hasta el 100 % de tu base del mes anterior.", "Segunda baja: desde el día 30.", "Tercera baja y las siguientes: no hay extra.", "Si te ingresan o te operan por una enfermedad: hasta el 100 %, desde que entras en el hospital hasta el alta.", "Si te ingresan por un accidente fuera del trabajo: hasta el 100 %, solo mientras estés en el hospital."],
    laboral: ["Si es un accidente de trabajo: hasta el 100 % de tu base del mes anterior, desde el principio y toda la baja."],
  },
  "Ourense": {
    art: "20", fin: "2026-12-31", sigue: true, url: "https://bop.depourense.es/portal/anuncio/341584",
    comun: ["Si la enfermedad dura más de 15 días: el 100 % del sueldo de convenio, hasta los 200 días.", "Si es una enfermedad y te ingresan: el 100 % mientras estés en el hospital. Y hasta 45 días más mientras te recuperas en casa."],
    laboral: ["Si es un accidente de trabajo: el 100 % del sueldo de convenio, desde el primer día."],
  },
  "Pontevedra": {
    art: "30", fin: "2022-12-31", sigue: true, url: "https://boppo.depo.gal/web/boppo/detalle/-/boppo/2019/08/28/2019042424/an.bop.PONTEVEDRA.20190828.2019042424.pdf",
    comun: ["Si te ingresan: hasta el 100 % del sueldo de convenio, la antigüedad y el complemento de convenio, mientras estés en el hospital.", "Si te operan: también mientras te recuperas, 90 días como mucho.", "En las demás enfermedades, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo, también yendo o volviendo: hasta el 100 % del sueldo base, la antigüedad, el complemento de convenio y el plus de noche, desde el primer día."],
  },
  "Salamanca": {
    art: "33", fin: "2028-12-31", sigue: true, url: "https://sede.diputaciondesalamanca.gob.es/documentacion/bop/2025/20250717/BOP-SA-20250717-015.pdf",
    comun: ["Enfermedad: desde el día 4, hasta el 100 % de tu sueldo con las pagas extra. Dura un año como mucho, contando desde el principio de la baja.", "Si es una enfermedad y te ingresan y te operan: hasta el 100 %, desde que entras en el hospital hasta el alta.", "Para cobrar el extra tienes que tener derecho a la paga de la Seguridad Social."],
    laboral: ["Si es un accidente de trabajo: hasta el 100 % de tu sueldo con las pagas extra, desde el primer día y toda la baja."],
  },
  "Segovia": {
    art: "31", fin: "2026-12-31", sigue: true, entero: true, plazo: "5 años", url: "https://www.dipsegovia.es/documents/39512/6a3e8783-5f5f-7c16-bd71-72c0c9b2f426",
    comun: ["Durante 30 días como mucho: hasta el 100 % del sueldo base y la antigüedad. Después, solo lo que marca la ley.", "Si te ingresan: hasta el 100 % del sueldo base y la antigüedad mientras estés en el hospital."],
    laboral: ["La empresa pone lo que falta para llegar al 100 % del sueldo base y la antigüedad, desde el primer día."],
  },
  "Soria": {
    art: "27", fin: "2025-12-31", sigue: true, url: "http://bop.dipsoria.es/index.php/mod.documentos/mem.descargar/fichero.documentos_1092_4fc79008%232E%23pdf",
    comun: ["Enfermedad: el 100 % de tu sueldo base los 25 primeros días.", "Para los demás días, ese artículo no pone extra."],
    laboral: ["Si es un accidente de trabajo: el 100 % de tu sueldo base, los días 1 a 60."],
  },
  "Valladolid": {
    art: "15", fin: "2029-12-31", sigue: true, url: "https://bop.sede.diputaciondevalladolid.es/boletines/2026/octubre/29/BOPVA-A-2026-03146.pdf",
    comun: ["Si has faltado poco al trabajo en los últimos 12 meses (un 5 % como mucho): el 100 % de tu sueldo desde el primer día.", "Si has faltado más: el 75 % desde el primer día.", "Si es una enfermedad y pasas 24 horas o más en el hospital: el 100 % desde el primer día.", "Si no vas a la revisión médica de la empresa sin un buen motivo, te puede quitar el extra."],
    laboral: ["Si es un accidente de trabajo: el 100 % de tu sueldo desde el primer día.", "Si no vas a la revisión médica de la empresa sin un buen motivo, te puede quitar el extra."],
  },
};
["Alicante", "Almería", "Huesca", "La Rioja", "Málaga"]
  .forEach((p) => { LIMPIEZA[p] = { motivo: "Todavía no hemos podido leer el convenio de esta provincia en su boletín oficial." }; });
if (typeof module !== "undefined") module.exports = { LIMPIEZA };
