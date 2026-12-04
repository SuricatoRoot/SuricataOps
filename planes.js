/* SuricataOps · planes.js
   Datos de rubros y planes, regla del plan, mensaje de WhatsApp, lectura del mensaje
   y generador de la explicación para el cliente. Lo usan consulta.html y asesor.html. */
(function(){
  var NAVY = '#0B3D66', TEAL = '#00A9BC', MINT = '#3AE0C4', W = '#fff', C = 'currentColor', N = NAVY, M = MINT;
  var WHATSAPP_NUMBER = '51991721520';
  // jefeTel: teléfono del jefe del área de soporte (solo para tickets que demoran). Cámbialo por el real.
  var EMPRESA = {razon: 'SURICATAOPS E.I.R.L.', ruc: '20616735382', jefeTel: '[TELÉFONO DEL JEFE DE SOPORTE]'};

  // ---------- íconos ----------
  var S = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="'+N+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">';
  var E = '</g></svg>';
  var ICON_ECO = '<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="'+N+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'
    +'<path d="M10 58 L34 36 L58 58" fill="'+TEAL+'"/><path d="M62 58 L86 36 L110 58" fill="'+TEAL+'"/>'
    +'<rect x="16" y="58" width="36" height="40" fill="'+W+'"/><rect x="68" y="58" width="36" height="40" fill="'+W+'"/>'
    +'<path d="M30 66 L60 40 L90 66" fill="'+M+'"/><rect x="36" y="66" width="48" height="36" fill="'+W+'"/>'
    +'<rect x="53" y="80" width="14" height="22" fill="'+N+'"/><circle cx="60" cy="71" r="4" fill="'+TEAL+'" stroke-width="3"/>'
    +'<rect x="22" y="68" width="9" height="9" fill="'+TEAL+'" stroke-width="3"/><rect x="89" y="68" width="9" height="9" fill="'+TEAL+'" stroke-width="3"/>'
    +'<rect x="6" y="102" width="108" height="8" rx="2" fill="'+N+'"/></g></svg>';
  var ICON_ADV = '<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="'+N+'" stroke-width="4" stroke-linejoin="round">'
    +'<rect x="12" y="46" width="40" height="62" fill="'+W+'"/><rect x="52" y="14" width="50" height="94" fill="'+N+'"/>'
    +'<g fill="'+TEAL+'" stroke-width="2.5"><rect x="19" y="54" width="10" height="10"/><rect x="35" y="54" width="10" height="10"/><rect x="19" y="70" width="10" height="10"/><rect x="35" y="70" width="10" height="10"/></g>'
    +'<g fill="'+M+'" stroke="'+M+'" stroke-width="1"><rect x="61" y="26" width="10" height="10"/><rect x="83" y="26" width="10" height="10"/><rect x="61" y="44" width="10" height="10"/><rect x="83" y="44" width="10" height="10"/><rect x="61" y="62" width="10" height="10"/><rect x="83" y="62" width="10" height="10"/></g>'
    +'<rect x="70" y="84" width="14" height="24" fill="'+W+'"/><ellipse cx="30" cy="94" rx="7" ry="10" fill="'+M+'" stroke-width="3"/><path d="M30 104 V112"/>'
    +'<path d="M6 110 H114"/>'
    +'<path d="M96 6 L112 12 V22 C112 30 106 35 96 38 C86 35 80 30 80 22 V12 Z" fill="'+M+'" stroke-width="3"/><path d="M89 21 L94 26 L103 16" fill="none" stroke-width="3"/></g></svg>';

  var ICON = {
    colegio: S+'<path d="M8 26 L32 12 L56 26" fill="'+C+'"/><rect x="12" y="26" width="40" height="30" fill="'+W+'"/><circle cx="32" cy="34" r="5" fill="'+C+'"/><rect x="27" y="44" width="10" height="12" fill="'+N+'"/><rect x="16" y="42" width="6" height="6" fill="'+C+'" stroke-width="2"/><rect x="42" y="42" width="6" height="6" fill="'+C+'" stroke-width="2"/><path d="M32 12 V4 h8 v5 h-8" fill="'+M+'" stroke-width="2.5"/><path d="M6 56 H58"/>'+E,
    instituto: S+'<path d="M4 26 L32 14 L60 26 L32 38 Z" fill="'+N+'"/><path d="M16 32 V44 C16 50 48 50 48 44 V32 L32 38 Z" fill="'+C+'"/><path d="M56 28 V44"/><circle cx="56" cy="47" r="3" fill="'+M+'"/>'+E,
    universidad: S+'<path d="M6 24 L32 10 L58 24 Z" fill="'+C+'"/><rect x="8" y="24" width="48" height="5" fill="'+W+'"/><rect x="12" y="29" width="6" height="21" fill="'+W+'"/><rect x="23" y="29" width="6" height="21" fill="'+W+'"/><rect x="35" y="29" width="6" height="21" fill="'+W+'"/><rect x="46" y="29" width="6" height="21" fill="'+W+'"/><rect x="6" y="50" width="52" height="7" fill="'+N+'"/>'+E,
    ferreteria: S+'<path d="M40 8 L52 20 L46 26 L34 14 Z" fill="'+N+'"/><path d="M40 20 L12 48 L18 54 L46 26" fill="'+C+'"/><path d="M12 14 C12 22 20 26 26 22 L48 46 C44 52 48 60 56 58 L52 52 L56 48 L60 52 C62 44 54 40 48 44 L26 20 C30 14 26 6 18 8 L22 12 L18 16 Z" fill="'+W+'" stroke-width="2.5"/>'+E,
    libreria: S+'<rect x="8" y="46" width="48" height="10" fill="'+C+'"/><rect x="12" y="36" width="42" height="10" fill="'+W+'"/><rect x="8" y="26" width="44" height="10" fill="'+N+'"/><path d="M14 46 V56 M18 36 V46" stroke-width="2"/><path d="M40 8 L46 24 L50 20 L54 24 L52 8 Z" fill="'+M+'"/>'+E,
    notaria: S+'<path d="M12 6 H40 L50 16 V58 H12 Z" fill="'+W+'"/><path d="M40 6 V16 H50" fill="'+W+'"/><path d="M18 22 H40 M18 30 H44 M18 38 H32" stroke-width="2.5"/><circle cx="42" cy="46" r="9" fill="'+C+'"/><path d="M37 54 L35 62 L42 58 L49 62 L47 54" fill="'+C+'" stroke-width="2.5"/>'+E,
    clinica: S+'<path d="M32 6 L54 14 V32 C54 46 44 54 32 58 C20 54 10 46 10 32 V14 Z" fill="'+W+'"/><path d="M27 20 H37 V28 H45 V38 H37 V46 H27 V38 H19 V28 H27 Z" fill="'+C+'"/>'+E,
    botica: S+'<g transform="rotate(-35 32 30)"><rect x="10" y="20" width="44" height="20" rx="10" fill="'+W+'"/><path d="M32 20 H44 A10 10 0 0 1 44 40 H32 Z" fill="'+C+'"/></g><path d="M10 54 H24 M17 47 V61" stroke="'+C+'" stroke-width="4"/>'+E,
    contable: S+'<rect x="14" y="6" width="36" height="52" rx="4" fill="'+N+'"/><rect x="19" y="11" width="26" height="11" fill="'+M+'" stroke-width="2"/><g fill="'+W+'" stroke-width="2"><rect x="19" y="27" width="7" height="6"/><rect x="29" y="27" width="7" height="6"/><rect x="19" y="37" width="7" height="6"/><rect x="29" y="37" width="7" height="6"/><rect x="19" y="47" width="7" height="6"/><rect x="29" y="47" width="7" height="6"/></g><rect x="39" y="27" width="7" height="26" fill="'+C+'" stroke-width="2"/>'+E,
    abogados: S+'<path d="M32 8 V54 M12 18 H52"/><circle cx="32" cy="10" r="3" fill="'+M+'"/><path d="M12 18 L4 36 H20 Z" fill="'+C+'"/><path d="M52 18 L44 36 H60 Z" fill="'+C+'"/><path d="M4 36 C4 44 20 44 20 36 M44 36 C44 44 60 44 60 36" fill="'+W+'"/><rect x="18" y="54" width="28" height="5" fill="'+N+'"/>'+E,
    restaurante: S+'<path d="M12 46 C12 30 22 22 32 22 C42 22 52 30 52 46 Z" fill="'+C+'"/><circle cx="32" cy="18" r="4" fill="'+M+'"/><rect x="6" y="46" width="52" height="6" rx="2" fill="'+N+'"/><path d="M22 36 C24 32 27 30 30 30" stroke="'+W+'" stroke-width="2.5"/>'+E,
    tienda: S+'<rect x="10" y="28" width="44" height="28" fill="'+W+'"/><path d="M6 16 H58 L56 28 H8 Z" fill="'+C+'"/><path d="M15 16 L14 28 M24 16 V28 M32 16 V28 M40 16 V28 M49 16 L50 28" stroke-width="2"/><rect x="16" y="36" width="14" height="20" fill="'+N+'"/><rect x="36" y="36" width="12" height="10" fill="'+M+'" stroke-width="2"/><path d="M6 56 H58"/>'+E,
    inmobiliaria: S+'<path d="M6 30 L28 12 L50 30" fill="'+C+'"/><rect x="11" y="30" width="34" height="26" fill="'+W+'"/><rect x="22" y="40" width="10" height="16" fill="'+N+'"/><circle cx="50" cy="44" r="7" fill="'+M+'"/><path d="M50 51 V62 M50 57 H55 M50 61 H54" stroke-width="2.5"/>'+E,
    otro: S+'<rect x="8" y="20" width="48" height="34" rx="4" fill="'+C+'"/><path d="M24 20 V14 C24 11 26 10 28 10 H36 C38 10 40 11 40 14 V20" fill="none"/><path d="M8 34 H56"/><rect x="28" y="30" width="8" height="8" fill="'+W+'" stroke-width="2.5"/>'+E
  };

  // pictogramas pequeños para el inventario y los dibujos de la explicación
  var P = {
    pc: S+'<rect x="6" y="8" width="52" height="34" rx="3" fill="'+W+'"/><rect x="11" y="13" width="42" height="24" fill="'+TEAL+'" stroke-width="2"/><path d="M26 42 L24 52 H40 L38 42"/><path d="M18 54 H46"/>'+E,
    pos: S+'<rect x="14" y="6" width="36" height="52" rx="5" fill="'+W+'"/><rect x="19" y="11" width="26" height="14" fill="'+M+'" stroke-width="2"/><g fill="'+N+'" stroke-width="1"><circle cx="24" cy="33" r="2.5"/><circle cx="32" cy="33" r="2.5"/><circle cx="40" cy="33" r="2.5"/><circle cx="24" cy="41" r="2.5"/><circle cx="32" cy="41" r="2.5"/><circle cx="40" cy="41" r="2.5"/></g><path d="M22 50 H42"/>'+E,
    imp: S+'<rect x="18" y="6" width="28" height="16" fill="'+W+'"/><rect x="6" y="22" width="52" height="24" rx="4" fill="'+TEAL+'"/><rect x="18" y="38" width="28" height="20" fill="'+W+'"/><path d="M24 46 H40 M24 52 H36" stroke-width="2"/>'+E,
    red: S+'<rect x="6" y="34" width="52" height="18" rx="4" fill="'+N+'"/><g fill="'+M+'" stroke="none"><circle cx="16" cy="43" r="3"/><circle cx="26" cy="43" r="3"/></g><path d="M44 34 V22 M44 22 C38 22 36 16 36 16 M44 22 C50 22 52 16 52 16" fill="none"/><path d="M30 18 C36 10 52 10 58 18 M34 22 C38 17 50 17 54 22" fill="none" stroke="'+TEAL+'" stroke-width="2.5" transform="translate(-6 -6)"/>'+E,
    soporte: S+'<path d="M12 36 V30 C12 18 21 10 32 10 C43 10 52 18 52 30 V36" fill="none"/><rect x="8" y="34" width="10" height="16" rx="3" fill="'+TEAL+'"/><rect x="46" y="34" width="10" height="16" rx="3" fill="'+TEAL+'"/><path d="M52 50 C52 56 46 58 38 58" fill="none"/><circle cx="36" cy="58" r="3" fill="'+M+'"/>'+E,
    visita: S+'<circle cx="24" cy="16" r="8" fill="'+M+'"/><path d="M10 56 V40 C10 32 16 28 24 28 C32 28 38 32 38 40 V56 Z" fill="'+TEAL+'"/><rect x="40" y="34" width="18" height="22" rx="2" fill="'+W+'"/><path d="M45 34 V30 H53 V34" fill="none"/>'+E,
    escudo: S+'<path d="M32 6 L54 14 V32 C54 46 44 54 32 58 C20 54 10 46 10 32 V14 Z" fill="'+M+'"/><path d="M22 32 L29 39 L43 25" fill="none" stroke-width="4"/>'+E,
    lista: S+'<rect x="12" y="6" width="40" height="52" rx="3" fill="'+W+'"/><rect x="24" y="2" width="16" height="8" rx="2" fill="'+TEAL+'"/><path d="M18 22 L21 25 L26 19 M30 22 H46 M18 34 L21 37 L26 31 M30 34 H46 M18 46 L21 49 L26 43 M30 46 H42" stroke-width="2.5" fill="none"/>'+E,
    nube: S+'<path d="M16 46 C8 46 6 38 10 34 C8 26 18 20 24 24 C26 14 42 12 46 22 C54 20 60 28 56 36 C62 40 58 46 52 46 Z" fill="'+W+'"/><path d="M32 44 V28 M25 35 L32 28 L39 35" fill="none" stroke="'+TEAL+'" stroke-width="3.5"/>'+E,
    ojo: S+'<path d="M4 32 C14 16 50 16 60 32 C50 48 14 48 4 32 Z" fill="'+W+'"/><circle cx="32" cy="32" r="10" fill="'+TEAL+'"/><circle cx="32" cy="32" r="4" fill="'+N+'"/>'+E,
    grupo: S+'<circle cx="20" cy="22" r="7" fill="'+M+'"/><circle cx="44" cy="22" r="7" fill="'+M+'"/><circle cx="32" cy="18" r="8" fill="'+TEAL+'"/><path d="M8 52 C8 40 14 34 20 34 M56 52 C56 40 50 34 44 34" fill="none"/><path d="M18 56 C18 40 24 32 32 32 C40 32 46 40 46 56 Z" fill="'+TEAL+'"/>'+E,
    reporte: S+'<rect x="10" y="6" width="44" height="52" rx="3" fill="'+W+'"/><rect x="18" y="34" width="7" height="16" fill="'+M+'" stroke-width="2"/><rect x="29" y="26" width="7" height="24" fill="'+TEAL+'" stroke-width="2"/><rect x="40" y="18" width="7" height="32" fill="'+N+'" stroke-width="2"/><path d="M16 14 H34" stroke-width="2.5"/>'+E,
    alarma: S+'<path d="M32 6 L60 56 H4 Z" fill="#FFD54F"/><path d="M32 24 V40" stroke-width="4"/><circle cx="32" cy="48" r="2.5" fill="'+N+'"/>'+E,
    correo: S+'<rect x="6" y="14" width="52" height="36" rx="3" fill="'+W+'"/><path d="M6 16 L32 36 L58 16" fill="none"/><circle cx="50" cy="46" r="9" fill="#E53935"/><path d="M50 41 V47 M50 51 V51.5" stroke="'+W+'" stroke-width="3"/>'+E,
    usb: S+'<rect x="22" y="22" width="20" height="36" rx="3" fill="'+TEAL+'"/><rect x="25" y="6" width="14" height="16" fill="'+W+'"/><path d="M29 11 V15 M35 11 V15" stroke-width="2.5"/><circle cx="32" cy="42" r="7" fill="#E53935"/><path d="M29 39 L35 45 M35 39 L29 45" stroke="'+W+'" stroke-width="2.5"/>'+E,
    bloqueo: S+'<rect x="4" y="6" width="56" height="38" rx="3" fill="'+W+'"/><rect x="9" y="11" width="46" height="28" fill="#FDECEA" stroke-width="2"/><path d="M26 54 H38 M32 44 V54"/><rect x="24" y="23" width="16" height="12" rx="2" fill="#E53935"/><path d="M27 23 V19 C27 14 37 14 37 19 V23" fill="none" stroke="#E53935"/>'+E,
    dinero: S+'<rect x="4" y="16" width="44" height="26" rx="3" fill="#A5D6A7"/><circle cx="26" cy="29" r="7" fill="'+W+'"/><rect x="16" y="24" width="44" height="26" rx="3" fill="#C8E6C9"/><circle cx="38" cy="37" r="7" fill="'+W+'"/><path d="M38 33 V41" stroke-width="2.5"/><path d="M52 6 L58 12 M58 6 L52 12" stroke="#E53935" stroke-width="3"/>'+E,
    calendario: S+'<rect x="6" y="10" width="52" height="46" rx="4" fill="'+W+'"/><rect x="6" y="10" width="52" height="12" fill="#E53935"/><path d="M18 6 V14 M46 6 V14"/><path d="M16 30 L24 38 M24 30 L16 38 M28 30 L36 38 M36 30 L28 38 M40 30 L48 38 M48 30 L40 38" stroke="#E53935" stroke-width="2.5"/><path d="M16 44 L24 52 M24 44 L16 52" stroke="#E53935" stroke-width="2.5"/>'+E,
    candado: S+'<rect x="12" y="28" width="40" height="30" rx="4" fill="'+M+'"/><path d="M20 28 V20 C20 8 44 8 44 20 V28" fill="none" stroke-width="4"/><circle cx="32" cy="41" r="4" fill="'+N+'"/><path d="M32 45 V50" stroke-width="3"/>'+E,
    cohete: S+'<path d="M32 4 C44 12 46 28 40 44 H24 C18 28 20 12 32 4 Z" fill="'+W+'"/><circle cx="32" cy="22" r="5" fill="'+TEAL+'"/><path d="M24 36 L14 46 L24 46 M40 36 L50 46 L40 46" fill="'+M+'"/><path d="M26 48 L28 58 L32 52 L36 58 L38 48" fill="#FFB74D" stroke-width="2.5"/>'+E,
    llave: S+'<circle cx="20" cy="32" r="12" fill="'+M+'"/><circle cx="20" cy="32" r="4" fill="'+W+'"/><path d="M32 32 H58 M50 32 V40 M42 32 V38" stroke-width="4"/>'+E
  };

  var ACC = {teal:['#00A9BC','rgba(0,169,188,0.10)'], violeta:['#5B4FC7','rgba(91,79,199,0.09)'], ambar:['#B4700A','rgba(180,112,10,0.09)'],
             verde:['#1D9A6C','rgba(29,154,108,0.10)'], magenta:['#C4287A','rgba(196,40,122,0.08)'], azul:['#2563A8','rgba(37,99,168,0.08)'],
             rojo:['#C4432B','rgba(196,67,43,0.09)'], gris:['#374151','rgba(55,65,81,0.08)']};

  var COMUNES = ['La internet se cae o está lenta','Una computadora está lenta o no prende','No imprime','Creo que tengo un virus',
                 'Me robaron o hackearon una cuenta (correo, WhatsApp, redes)','Quiero copias de seguridad de mi información',
                 'Quiero mantenimiento mensual de mis equipos','Quiero proteger mi negocio (ciberseguridad)'];

  // g = grupo del escenario de ataque · venta = ingreso diario de referencia (S/) para estimar pérdidas
  var RUBROS = [
    {id:'colegio', n:'Colegio', c:'azul', g:'educ', venta:3000, adv:true, por:'guarda datos de menores de edad', ph:'Ej: el laboratorio de cómputo tiene 3 PCs que no prenden y la WiFi no llega a las aulas del segundo piso.', extra:['Laboratorio de cómputo','WiFi para aulas','Plataforma virtual / notas','Cámaras de seguridad']},
    {id:'instituto', n:'Instituto superior', c:'violeta', g:'educ', venta:4000, adv:true, por:'guarda datos de alumnos y notas', ph:'Ej: los laboratorios se llenan de virus por los USB de los alumnos.', extra:['Laboratorios de cómputo','WiFi para alumnos','Plataforma virtual / notas','Cámaras de seguridad']},
    {id:'universidad', n:'Universidad', c:'teal', g:'educ', venta:15000, adv:true, por:'guarda datos de alumnos, notas y pagos', ph:'Ej: necesitamos ordenar los laboratorios y la red de varias sedes.', extra:['Laboratorios de cómputo','Red de varias sedes','Plataforma virtual / notas','Servidores']},
    {id:'ferreteria', n:'Ferretería', c:'ambar', g:'comercio', venta:2000, adv:false, ph:'Ej: la caja se cuelga al emitir boletas y la impresora térmica a veces no imprime.', extra:['Facturación electrónica','POS / caja','Cámaras de seguridad']},
    {id:'libreria', n:'Librería', c:'magenta', g:'comercio', venta:1200, adv:false, ph:'Ej: el sistema de ventas va lento y la fotocopiadora no imprime desde la PC.', extra:['Facturación electrónica','POS / caja','Fotocopiadora / impresión']},
    {id:'notaria', n:'Notaría', c:'gris', g:'legal', venta:3000, adv:true, por:'maneja documentos legales confidenciales', ph:'Ej: los escáneres no guardan en la carpeta compartida y queremos respaldar los documentos.', extra:['Escáneres','Carpetas compartidas','Firma digital']},
    {id:'clinica', n:'Clínica / Consultorio', c:'rojo', g:'salud', venta:3000, adv:true, por:'guarda historias clínicas (datos de salud)', ph:'Ej: el software de historias clínicas está lento y no sabemos si tenemos copia de seguridad.', extra:['Historias clínicas / software médico','Rayos X o equipos conectados','Cámaras de seguridad']},
    {id:'botica', n:'Botica / Farmacia', c:'verde', g:'comercio', venta:1500, adv:false, ph:'Ej: el sistema de inventario se desconecta y la impresora de tickets falla.', extra:['Facturación electrónica','POS / caja','Inventario']},
    {id:'contable', n:'Estudio contable', c:'teal', g:'contable', venta:1500, adv:true, por:'maneja claves SOL y datos tributarios de otras empresas', ph:'Ej: queremos proteger las claves SOL de nuestros clientes y respaldar los archivos.', extra:['Claves SOL / SUNAT','Carpetas compartidas','PLE / sistemas contables']},
    {id:'abogados', n:'Estudio de abogados', c:'azul', g:'legal', venta:2000, adv:true, por:'maneja expedientes confidenciales', ph:'Ej: recibimos correos sospechosos y queremos cuidar los expedientes.', extra:['Correos sospechosos','Carpetas compartidas','Trabajo remoto / VPN']},
    {id:'restaurante', n:'Restaurante / Cafetería', c:'rojo', g:'comercio', venta:2500, adv:false, ph:'Ej: el POS se desconecta en hora punta y la WiFi de clientes es la misma de la caja.', extra:['POS / caja','WiFi para clientes','Cámaras de seguridad']},
    {id:'tienda', n:'Tienda / Comercio', c:'violeta', g:'comercio', venta:1500, adv:false, ph:'Ej: necesitamos que las PCs de venta no fallen y tener copia de la información.', extra:['Facturación electrónica','POS / caja','Cámaras de seguridad']},
    {id:'inmobiliaria', n:'Inmobiliaria', c:'verde', g:'inmob', venta:1000, adv:false, ph:'Ej: compartimos archivos de clientes por WhatsApp y queremos ordenarlo.', extra:['Carpetas compartidas','Correo corporativo']},
    {id:'otro', n:'Otro negocio', c:'gris', g:'otro', venta:1000, adv:false, ph:'Cuéntanos a qué se dedica tu negocio y qué necesitas.', extra:[]}
  ];

  // ---------- escenarios de ataque por tipo de negocio ----------
  var ESC = {
    comercio: {inicio:'usb', titulo:'Un virus bloquea la computadora de caja',
      pasos:['Alguien abre un archivo de un correo o conecta un USB infectado en la PC de ventas.',
             'Un virus de secuestro (ransomware) bloquea la PC y el sistema de ventas. Aparece un mensaje pidiendo pago para desbloquear.',
             'No puedes emitir boletas ni facturas, el POS no funciona y tienes que cerrar o vender “a mano”.'],
      dias:[3,7], perdida:'Ventas que dejas de hacer', extra:['Clientes que se van a la competencia','Inventario y ventas del mes que se pierden si no había copia','Multas o problemas con SUNAT por comprobantes no emitidos']},
    educ: {inicio:'usb', titulo:'Un virus bloquea las computadoras y la plataforma de notas',
      pasos:['Un alumno conecta un USB infectado en el laboratorio, o llega un correo falso a secretaría.',
             'El virus se pasa por la red a las PCs de administración: bloquea notas, matrículas y pagos.',
             'Se filtran datos de alumnos (menores de edad) y los padres pierden la confianza en la institución.'],
      dias:[5,14], perdida:'Clases, cobros y trámites detenidos', extra:['Datos personales de alumnos expuestos (Ley 29733 de Protección de Datos)','Reclamos de padres y pérdida de matrículas','Notas y registros que hay que rehacer']},
    salud: {inicio:'correo', titulo:'Las historias clínicas quedan bloqueadas o filtradas',
      pasos:['Llega un correo que parece de un proveedor o del seguro, con un archivo adjunto.',
             'El virus bloquea el software de historias clínicas y la agenda de citas.',
             'No puedes atender con normalidad y los datos de salud de tus pacientes pueden filtrarse.'],
      dias:[3,10], perdida:'Consultas y atenciones que no se hacen', extra:['Datos de salud expuestos: son datos sensibles (Ley 29733)','Pacientes que no vuelven','Historias clínicas que no se pueden recuperar sin copia']},
    legal: {inicio:'correo', titulo:'Roban expedientes con un correo falso',
      pasos:['Llega un correo que parece de un juzgado, cliente o banco, con un enlace.',
             'Al entrar, roban la clave del correo y acceden a expedientes y documentos.',
             'Usan tu correo para engañar a tus clientes (por ejemplo, pidiendo pagos a otra cuenta).'],
      dias:[3,7], perdida:'Trabajo detenido y casos retrasados', extra:['Documentos confidenciales filtrados','Clientes estafados en tu nombre','Daño a la reputación del estudio o notaría']},
    contable: {inicio:'correo', titulo:'Roban las claves SOL de tus clientes',
      pasos:['Llega un correo “de SUNAT” con un enlace o archivo falso.',
             'El virus roba las claves guardadas en la PC: SOL, bancos y correos de tus clientes.',
             'Pueden presentar o cambiar declaraciones y sacar información de varias empresas a la vez.'],
      dias:[3,10], perdida:'Declaraciones y cierres que se retrasan', extra:['Clientes afectados (cada uno es una empresa)','Responsabilidad por datos tributarios de terceros','Pérdida de clientes y de reputación']},
    inmob: {inicio:'correo', titulo:'Un correo falso cambia la cuenta de un pago',
      pasos:['Alguien entra a tu correo o se hace pasar por ti con un correo parecido.',
             'Envía a un cliente un mensaje “actualizando” la cuenta bancaria para un pago de alquiler o separación.',
             'El cliente paga a la cuenta del estafador y te reclama a ti.'],
      dias:[2,5], perdida:'Operaciones detenidas mientras se aclara', extra:['El dinero del pago desviado (puede ser una separación completa)','Reclamos y pérdida de confianza de clientes','Documentos de clientes expuestos']},
    otro: {inicio:'correo', titulo:'Un virus bloquea las computadoras del negocio',
      pasos:['Alguien abre un archivo o enlace falso que llegó por correo o WhatsApp.',
             'Un virus de secuestro (ransomware) bloquea las computadoras y pide un pago.',
             'El negocio se detiene y la información puede perderse si no había copia.'],
      dias:[3,7], perdida:'Trabajo y ventas detenidas', extra:['Información que no se puede recuperar sin copia','Clientes que se van','Tiempo de tu personal sin poder trabajar']}
  };

  function rubroPorId(id){ for (var i=0;i<RUBROS.length;i++) if (RUBROS[i].id===id) return RUBROS[i]; return null; }
  function rubroPorNombre(n){ n=(n||'').trim().toLowerCase(); for (var i=0;i<RUBROS.length;i++) if (RUBROS[i].n.toLowerCase()===n) return RUBROS[i]; return null; }

  // ---------- regla del plan: el riesgo y el tamaño deciden ----------
  function plan(d){
    var r = rubroPorId(d.rubro), why = [];
    if (r && r.adv) why.push('tu negocio ' + r.por);
    if (d.pcs > 15) why.push('tienes ' + d.pcs + ' computadoras (más de 15)');
    if (d.red >= 4) why.push('tienes ' + d.red + ' equipos de red');
    var adv = why.length > 0;
    return {
      adv: adv, why: why,
      nombre: adv ? 'Plan avanzado mensual' : 'Plan económico mensual',
      porque: adv ? 'Porque ' + why.join(' y ') + '.' : 'Para tu tamaño, con soporte remoto, visita mensual y seguridad básica.',
      motivo: adv ? why.join('; ') : 'hasta 15 computadoras y sin información delicada',
      medida: d.pcs > 40
    };
  }

  // ---------- mensaje de WhatsApp (y su lectura en asesor.html) ----------
  function mensaje(d){
    var r = rubroPorId(d.rubro), p = plan(d), L = [];
    L.push('Hola SuricataOps, quiero información de un plan mensual.');
    L.push('');
    L.push('*PLAN: ' + p.nombre.toUpperCase() + '*' + (p.medida ? ' (propuesta a medida)' : ''));
    L.push('Motivo: ' + p.motivo);
    L.push('');
    L.push('*Rubro:* ' + r.n);
    L.push('*Nombre:* ' + d.nombre);
    L.push('*Empresa:* ' + d.empresa);
    L.push('*Computadoras:* ' + d.pcs + ' | *POS:* ' + d.pos + ' | *Impresoras:* ' + d.imp + ' | *Equipos de red:* ' + d.red);
    if (d.necesito.length){ L.push(''); L.push('*Necesito:*'); d.necesito.forEach(function(t){ L.push('- ' + t); }); }
    if (d.detalle){ L.push(''); L.push('*Detalle:* ' + d.detalle); }
    return L.join('\n');
  }
  function urlWhatsApp(d){ return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(mensaje(d)); }

  // acepta el texto copiado de WhatsApp con o sin asteriscos y con la fecha/hora delante
  function leerMensaje(t){
    t = String(t || '').replace(/\r/g, '');
    function campo(nombre){ var m = t.match(new RegExp('\\*?' + nombre + ':\\*?[ \\t]*([^\\n|]*)', 'i')); return m ? m[1].replace(/\*/g,'').trim() : ''; }
    function n(nombre){ var v = parseInt(campo(nombre), 10); return isNaN(v) || v < 0 ? 0 : v; }
    var r = rubroPorNombre(campo('Rubro'));
    var necesito = [], bloque = t.match(/\*?Necesito:\*?\s*\n([\s\S]*?)(\n\s*\n|\n\s*\*?Detalle:|$)/i);
    if (bloque) bloque[1].split('\n').forEach(function(l){ l = l.trim(); if (/^[-•]/.test(l)) necesito.push(l.replace(/^[-•]\s*/, '')); });
    var det = t.match(/\*?Detalle:\*?\s*([\s\S]*)$/i);
    var d = {rubro: r ? r.id : '', nombre: campo('Nombre'), empresa: campo('Empresa'), pcs: n('Computadoras'), pos: n('POS'),
             imp: n('Impresoras'), red: n('Equipos de red'), necesito: necesito, detalle: det ? det[1].trim() : ''};
    var falta = [];
    if (!r) falta.push('Rubro'); if (!d.nombre) falta.push('Nombre'); if (!d.empresa) falta.push('Empresa'); if (!d.pcs) falta.push('Computadoras');
    return {datos: d, falta: falta};
  }

  // ---------- utilidades ----------
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function soles(n){ return 'S/ ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function dos(n){ return (n < 10 ? '0' : '') + n; }
  function limpio(s){ return String(s || '').replace(/[\\\/:*?"<>|\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60) || 'Cliente'; }
  function sello(f){ return f.getFullYear() + '-' + dos(f.getMonth()+1) + '-' + dos(f.getDate()) + ' ' + dos(f.getHours()) + '.' + dos(f.getMinutes()); }
  function nombres(d, f){
    f = f || new Date();
    return {carpeta: sello(f) + ' - ' + limpio(d.empresa) + ' - ' + limpio(d.nombre),
            archivo: 'Tu plan SuricataOps - ' + limpio(d.empresa) + '.html',
            descarga: sello(f) + ' - ' + limpio(d.empresa) + ' - Tu plan SuricataOps.html'};
  }

  // ---------- estimación de un ataque ----------
  function costo(d){
    var r = rubroPorId(d.rubro), e = ESC[r.g];
    var otros = d.pos + d.imp + d.red;
    var recup = d.pcs * 180 + otros * 60;
    var min = e.dias[0] * r.venta + recup, max = e.dias[1] * r.venta + recup;
    return {dias: e.dias, venta: r.venta, ventasMin: e.dias[0] * r.venta, ventasMax: e.dias[1] * r.venta, recup: recup, min: min, max: max};
  }

  // ---------- explicación para el cliente (HTML autónomo) ----------
  function propuesta(d, fecha){
    fecha = fecha || new Date();
    var r = rubroPorId(d.rubro), p = plan(d), e = ESC[r.g], k = costo(d), acc = ACC[r.c];
    var meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    var fechaTxt = fecha.getDate() + ' de ' + meses[fecha.getMonth()] + ' de ' + fecha.getFullYear();

    function fila(icono, cant, etiqueta){
      if (!cant) return '';
      var n = Math.min(cant, 12), s = '';
      for (var i=0;i<n;i++) s += '<span class="pic">' + icono + '</span>';
      if (cant > n) s += '<span class="mas">+' + (cant - n) + '</span>';
      return '<div class="inv-row"><div class="inv-num">' + cant + '</div><div><div class="inv-lbl">' + etiqueta + '</div><div class="pics">' + s + '</div></div></div>';
    }
    function tile(icono, titulo, texto){ return '<div class="tile"><div class="tile-ic">' + icono + '</div><b>' + titulo + '</b><span>' + texto + '</span></div>'; }

    var incluye = p.adv ? [
      [P.soporte, 'Soporte por tickets', 'Creas un ticket y tu soporte asignado lo resuelve en tu horario de 9 horas.'],
      [P.lista, 'Estudio de tu seguridad', 'Revisamos tu negocio y te decimos qué proteger primero.'],
      [P.ojo, 'Vigilamos tus equipos', 'Te avisamos si algo raro pasa, antes de que se vuelva un problema.'],
      [P.nube, 'Copias de tu información', 'Guardadas fuera de tu local y probadas cada 3 meses.'],
      [P.visita, '2 visitas al mes', 'Una de mantenimiento y una de seguridad.'],
      [P.grupo, 'Capacitamos a tu equipo', 'Para que nadie caiga en correos o mensajes falsos.'],
      [P.alarma, 'Si te atacan, respondemos', 'La atención de incidentes está incluida.'],
      [P.reporte, 'Reporte mensual con semáforo', 'Ves en una hoja cómo está tu negocio.']
    ] : [
      [P.soporte, 'Soporte por tickets', 'Creas un ticket y tu soporte asignado lo resuelve en tu horario de 9 horas.'],
      [P.visita, '1 visita al mes', 'Medio día de mantenimiento preventivo en tu local.'],
      [P.lista, 'Revisión de seguridad básica', 'Antivirus, actualizaciones, claves y copias: al inicio y cada 3 meses.'],
      [P.escudo, 'Recomendaciones claras', 'Te decimos qué mejorar, en palabras simples.'],
      [P.reporte, 'Reporte mensual', 'Qué atendimos y qué te recomendamos.']
    ];

    var porque = p.adv ? p.why.map(function(w){ return '<li>' + P.escudo + '<span>' + esc(w.charAt(0).toUpperCase() + w.slice(1)) + '.</span></li>'; }).join('')
      : '<li>' + P.escudo + '<span>Tu negocio tiene ' + d.pcs + ' computadora' + (d.pcs === 1 ? '' : 's') + ': con soporte rápido y una visita al mes es suficiente.</span></li>'
      + '<li>' + P.escudo + '<span>No guardas información delicada de terceros, así que lo básico bien hecho te protege.</span></li>';
    if (p.medida) porque += '<li>' + P.escudo + '<span>Con más de 40 computadoras te preparamos una propuesta a medida.</span></li>';

    var contaste = '';
    if (d.necesito.length) contaste += '<ul class="chips">' + d.necesito.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    if (d.detalle) contaste += '<blockquote>“' + esc(d.detalle) + '”</blockquote>';

    var inicioIc = e.inicio === 'usb' ? P.usb : P.correo;

    // ---- cómo te atendemos: tickets, 9 horas, departamento de TI completo
    var flujo = [
      [P.lista, 'Creas un ticket', 'Desde el sistema de tickets que instalamos en tu empresa. Cada pedido recibe un número.'],
      [P.grupo, 'Se asigna a tu soporte', 'El ticket llega al personal de soporte asignado a tu empresa.'],
      [P.soporte, 'Lo resolvemos en tu horario', 'Dentro de tus 9 horas de atención, a distancia o en tu local.'],
      [P.reporte, 'Reporte mensual', 'Con los tickets del mes armamos tu reporte: qué se atendió y qué sigue.']
    ];
    var horas = '';
    for (var hh = 6; hh <= 22; hh++) horas += '<text x="' + (20 + (hh - 6) * 40) + '" y="78" text-anchor="middle" font-size="12" fill="#4A5A66">' + hh + '</text>';
    var reloj = '<svg viewBox="0 0 680 90" role="img" aria-label="Ejemplo de horario de 8 a 17 horas">'
      + '<rect x="20" y="30" width="640" height="26" rx="13" fill="#E1E8ED"/>'
      + '<rect x="100" y="30" width="360" height="26" rx="13" fill="#00A9BC"/>'
      + '<text x="280" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">9 horas de servicio para tu empresa</text>'
      + '<text x="100" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0B3D66">Inicio que tú eliges</text>'
      + horas + '</svg>';
    var areas = [
      ['Mesa de ayuda', 'Atiende tus pedidos y dudas del día a día.'],
      ['Soporte técnico', 'Repara y mantiene computadoras, POS e impresoras.'],
      ['Redes e infraestructura', 'Internet, WiFi, router, cableado y servidores.'],
      ['Ciberseguridad', p.adv ? 'Estudia, protege y vigila tu negocio; responde si hay un ataque.' : 'Revisa lo básico y te recomienda qué mejorar.']
    ];
    if (p.adv) areas.push(['Monitoreo (SIEM)', 'Registra lo que pasa en tu red para detectar algo raro a tiempo.']);

    // ---- plan de trabajo mes a mes (lo lee el cliente y lo sigue el equipo TI)
    var trabajo = [
      {ic: P.lista, mes: 'Mes 1', t: 'Conocer y ordenar tu empresa',
       cli: 'Empieza con la instalación presencial. Luego identificamos toda tu red, tus equipos y los programas que usan, y ordenamos la parte lógica: usuarios, claves, carpetas y accesos.',
       ti: ['Visita de instalación: el operador se presenta con su identificación', 'Inventario de equipos: PCs, POS, impresoras, router, switch y WiFi', 'Instalar el sistema de tickets y el sistema de soporte remoto en cada equipo', 'Enseñar al personal a crear un ticket', 'Inventario de programas y licencias de cada equipo', 'Mapa de la red: direcciones, conexiones y servicios', 'Ordenar usuarios, claves, carpetas compartidas y accesos', 'Revisar si existen copias de seguridad y dónde están']},
      {ic: P.ojo, mes: 'Mes 2', t: 'Análisis de ciberseguridad',
       cli: 'Con todo ordenado, revisamos tu empresa buscando los riesgos: qué podría aprovechar un atacante y qué información podrías perder.',
       ti: ['Antivirus y actualizaciones de Windows y programas', 'Claves débiles, cuentas compartidas o sin uso', 'Permisos: quién ve y modifica cada carpeta', 'Configuración del router y la WiFi (claves, puertos abiertos, red de invitados)', 'Correo y WhatsApp: verificación en dos pasos', 'Informe de riesgos ordenado de mayor a menor']},
      {ic: P.candado, mes: 'Mes 3', t: 'Aplicar las mejoras',
       cli: 'Corregimos lo encontrado en el mes 2 para reducir el riesgo de robo de información o de un ataque, y dejamos funcionando tu plan de copias de seguridad.',
       ti: ['Corregir los riesgos del informe, empezando por los más graves', 'Plan de copias (backup): qué se copia, cada cuánto y dónde', p.adv ? 'Copia 3-2-1: en tu local, en otro disco y fuera de tu local' : 'Copia en un disco que no quede conectado a la PC', 'Primera prueba de recuperación de una copia', 'Charla corta al personal sobre correos y mensajes falsos', 'Reporte con el antes y el después']}
    ];
    if (p.adv) trabajo.push(
      {ic: P.escudo, mes: 'Mes 4', t: 'Análisis físico y blindaje de la red',
       cli: 'Revisamos tu local (dónde están los equipos, el cableado y quién tiene acceso) y te sugerimos lo que necesitas para endurecer la seguridad. Por ejemplo, un router MikroTik que enlazamos con nuestro centro de operaciones por una red privada y segura, para vigilar tu red y guardar tus copias fuera de tu local.',
       ti: ['Recorrido físico: ubicación de equipos, gabinete, cableado, accesos y energía (UPS)', 'Lista de equipos sugeridos con su motivo (el cliente los compra)', 'Instalar y configurar el MikroTik del cliente', 'Enlace por red privada (VPN) con el centro de operaciones de SuricataOps', 'Conectar los registros al SIEM y a los servidores de monitoreo', 'Copias automáticas fuera del local por la red privada y prueba de recuperación']});
    var sigue = p.adv
      ? 'Desde el mes 5: vigilancia continua, 2 visitas al mes, capacitación y una prueba de copias cada 3 meses, siempre con tu reporte mensual.'
      : 'Desde el mes 4: soporte, una visita mensual, revisión de seguridad cada 3 meses y tu reporte mensual. Si tu empresa crece o quieres blindar tu red, pasas al Plan avanzado sin empezar de cero.';

    var css = ':root{--navy:#0B3D66;--navy-dark:#082A45;--teal:#00A9BC;--mint:#3AE0C4;--paper:#FAFBFC;--paper-2:#F1F5F7;--ink:#14202B;--ink-soft:#4A5A66;--line:#E1E8ED;--red:#C4432B;--acc:' + acc[0] + ';--acc-bg:' + acc[1] + '}'
      + '*{box-sizing:border-box;margin:0;padding:0}body{font-family:Manrope,"Segoe UI",system-ui,sans-serif;background:var(--paper);color:var(--ink);line-height:1.6;-webkit-font-smoothing:antialiased}'
      + 'svg{display:block;max-width:100%}.wrap{max-width:900px;margin:0 auto;padding:0 22px}'
      + 'header{background:#fff;border-bottom:1px solid var(--line)}.top{display:flex;justify-content:space-between;align-items:center;padding:14px 22px;max-width:900px;margin:0 auto;gap:10px}'
      + '.brand{display:flex;align-items:center;gap:9px;font-weight:800;color:var(--navy);font-size:17px}.fecha{font-size:13px;color:var(--ink-soft)}'
      + '.hero{background:linear-gradient(135deg,var(--navy),var(--navy-dark));color:#fff;padding:40px 0 46px}'
      + '.hero-in{display:grid;grid-template-columns:1fr 190px;gap:26px;align-items:center}.hola{color:var(--mint);font-weight:700;font-size:15px}'
      + '.hero h1{font-size:34px;line-height:1.15;font-weight:800;margin:6px 0 12px}.hero p{color:#C7DAE8;font-size:16px}'
      + '.plan-ic{background:#fff;border-radius:50%;width:190px;height:190px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 8px rgba(58,224,196,.25)}.plan-ic svg{width:140px;height:140px}'
      + '.rub{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:30px;padding:5px 14px 5px 6px;margin-top:16px;font-weight:700;font-size:14px}'
      + '.rub i{width:30px;height:30px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;color:var(--acc)}.rub i svg{width:22px;height:22px}'
      + 'section{padding:38px 0}section+section{border-top:1px solid var(--line)}.k{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--teal)}'
      + 'h2{font-size:25px;font-weight:800;color:var(--navy);margin:4px 0 18px;line-height:1.2}'
      + '.porque{list-style:none;display:grid;gap:12px}.porque li{display:flex;gap:14px;align-items:center;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:14px 16px;font-size:16px}.porque svg{width:40px;height:40px;flex-shrink:0}'
      + '.inv{display:grid;gap:12px}.inv-row{display:flex;gap:16px;align-items:center;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:12px 16px}.inv-num{font-size:30px;font-weight:800;color:var(--navy);min-width:46px;text-align:center}'
      + '.inv-lbl{font-weight:700;color:var(--navy);font-size:14px}.pics{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;align-items:center}.pic svg{width:30px;height:30px}.mas{font-weight:800;color:var(--teal);margin-left:4px}'
      + '.chips{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.chips li{background:var(--acc-bg);border:1.5px solid var(--acc);border-radius:20px;padding:6px 13px;font-size:14px;font-weight:600}'
      + 'blockquote{background:#fff;border-left:5px solid var(--acc);border-radius:0 10px 10px 0;padding:14px 18px;font-size:15.5px;color:var(--ink-soft);font-style:italic}'
      + '.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}.tile{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:18px 16px;text-align:center;position:relative;overflow:hidden}'
      + '.tile::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:var(--teal)}.tile-ic{width:74px;height:74px;margin:0 auto 10px;border-radius:50%;background:rgba(0,169,188,.10);display:flex;align-items:center;justify-content:center}.tile-ic svg{width:48px;height:48px}'
      + '.tile b{display:block;color:var(--navy);font-size:15.5px;line-height:1.3;margin-bottom:4px}.tile span{font-size:13.5px;color:var(--ink-soft)}'
      + '.ataque{background:#FFF6F4}.ataque h2{color:#8E2A18}.ataque .k{color:var(--red)}'
      + '.comic{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;counter-reset:p}.panel{background:#fff;border:2px solid #F3C6BC;border-radius:14px;padding:18px 16px;text-align:center;position:relative}'
      + '.panel::before{counter-increment:p;content:counter(p);position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:var(--red);color:#fff;width:26px;height:26px;border-radius:50%;font-weight:800;font-size:14px;line-height:26px}'
      + '.panel svg{width:84px;height:84px;margin:6px auto 10px}.panel p{font-size:14.5px}'
      + '.costos{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:22px}.cost{background:#fff;border:1.5px solid #F3C6BC;border-radius:14px;padding:16px;display:flex;gap:12px;align-items:center}.cost svg{width:52px;height:52px;flex-shrink:0}'
      + '.cost small{display:block;font-size:12.5px;color:var(--ink-soft)}.cost b{font-size:19px;color:#8E2A18;line-height:1.2}'
      + '.total{margin-top:16px;background:var(--red);color:#fff;border-radius:14px;padding:20px 22px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}.total span{font-size:15px;font-weight:600}.total b{font-size:30px;font-weight:800}'
      + '.ademas{margin-top:16px;background:#fff;border:1.5px dashed #E8A99B;border-radius:12px;padding:14px 18px}.ademas b{color:#8E2A18}.ademas ul{margin:6px 0 0 18px;font-size:14.5px}'
      + '.nota{font-size:12.5px;color:var(--ink-soft);margin-top:10px}'
      + '.vs{display:grid;grid-template-columns:1fr 1fr;border-radius:14px;overflow:hidden;border:1.5px solid var(--line);margin-top:22px}.vs>div{padding:20px}.vs-no{background:#fff}.vs-si{background:var(--navy);color:#fff}'
      + '.vs h3{font-size:15px;margin-bottom:10px}.vs-no h3{color:var(--red)}.vs-si h3{color:var(--mint)}.vs ul{list-style:none;display:grid;gap:8px;font-size:14.5px}.vs-no li::before{content:"✕  ";color:var(--red);font-weight:800}.vs-si li::before{content:"✓  ";color:var(--mint);font-weight:800}'
      + '.camino{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;position:relative}.paso{text-align:center;position:relative}.paso .c{width:84px;height:84px;margin:0 auto 10px;border-radius:50%;background:#fff;border:3px solid var(--teal);display:flex;align-items:center;justify-content:center;position:relative;z-index:1}'
      + '.paso .c svg{width:50px;height:50px}.camino::before{content:"";position:absolute;top:42px;left:12%;right:12%;height:3px;background:repeating-linear-gradient(90deg,var(--teal) 0 10px,transparent 10px 18px)}.paso b{display:block;color:var(--navy);font-size:15px}.paso span{font-size:13.5px;color:var(--ink-soft)}'
      + '.consejos{counter-reset:c;list-style:none;display:grid;gap:10px}.consejos li{counter-increment:c;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:12px 16px 12px 56px;position:relative;font-size:15px}'
      + '.consejos li::before{content:counter(c);position:absolute;left:14px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:50%;background:var(--mint);color:var(--navy-dark);font-weight:800;text-align:center;line-height:30px}'
      + '.cierre{background:linear-gradient(135deg,var(--navy),var(--navy-dark));color:#fff;text-align:center;border-radius:18px;padding:34px 24px;margin:10px 0 40px}.cierre h2{color:#fff;margin-bottom:8px}.cierre p{color:#C7DAE8;max-width:520px;margin:0 auto 18px}'
      + '.wa{display:inline-flex;align-items:center;gap:8px;background:#25D366;color:#fff;text-decoration:none;font-weight:800;padding:12px 22px;border-radius:8px}'
      + '.instala,.jefe{display:flex;gap:18px;align-items:flex-start;border-radius:16px;padding:18px 20px;margin-bottom:22px}.instala{background:var(--navy);color:#fff}.instala h3{color:var(--mint);font-size:17px;margin-bottom:4px}.instala p{color:#C7DAE8;font-size:14.5px}.instala ol{margin:6px 0 0 20px;font-size:14.5px;display:grid;gap:3px}'
      + '.instala .c,.jefe .c{flex-shrink:0;width:72px;height:72px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}.instala .c svg,.jefe .c svg{width:46px;height:46px}'
      + '.sub3{color:var(--navy);font-size:17px;margin-bottom:14px}'
      + '.jefe{background:#FFF6F4;border:1.5px solid #F3C6BC;margin:16px 0 0;align-items:center}.jefe .c{border:2px solid #F3C6BC}.jefe b{color:#8E2A18}.jefe>div{min-width:0}.jefe span{display:block;font-size:14.5px}.jefe .tel{font-size:18px;overflow-wrap:anywhere}'
      + '.depto{background:var(--paper-2);border-radius:16px;padding:20px 22px;margin-top:22px}.depto h3{color:var(--navy);font-size:17px;margin-bottom:4px}.depto>p{font-size:14.5px;color:var(--ink-soft);margin-bottom:12px}'
      + '.areas{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}.areas div{background:#fff;border:1.5px solid var(--line);border-top:4px solid var(--teal);border-radius:10px;padding:10px 12px}.areas b{display:block;color:var(--navy);font-size:14px}.areas span{font-size:12.5px;color:var(--ink-soft)}'
      + '.horario{background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:18px 20px;margin-top:22px}.horario h3{color:var(--navy);font-size:17px}.horario ul{margin:8px 0 0 18px;font-size:14.5px;display:grid;gap:4px}'
      + '.mes{display:grid;grid-template-columns:84px 1fr;gap:16px;background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:18px;margin-bottom:14px}'
      + '.mes-ic{text-align:center}.mes-ic .c{width:72px;height:72px;border-radius:50%;border:3px solid var(--teal);display:flex;align-items:center;justify-content:center;margin:0 auto 6px}.mes-ic .c svg{width:42px;height:42px}.mes-ic b{color:var(--teal);font-size:14px;font-weight:800}'
      + '.mes h3{color:var(--navy);font-size:17px;margin-bottom:4px}.mes p{font-size:14.5px}.mes .solo{display:inline-block;background:var(--navy);color:#fff;font-size:11.5px;font-weight:800;border-radius:12px;padding:2px 10px;margin-left:6px;vertical-align:middle}'
      + '.mes details,.mes .ti{margin-top:10px;background:var(--paper-2);border-radius:10px;padding:10px 14px}.mes .ti small{font-size:11.5px;font-weight:800;color:var(--teal);letter-spacing:.05em;text-transform:uppercase}'
      + '.mes .ti ul{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:3px 16px;margin-top:4px;font-size:13px;color:var(--ink-soft)}.mes .ti li::before{content:"☐ ";color:var(--teal);font-weight:800}'
      + '.sigue{background:var(--navy);color:#fff;border-radius:14px;padding:16px 20px;font-size:15px}.sigue b{color:var(--mint)}'
      + '.empresa{font-size:12px;color:var(--ink-soft);text-align:right;line-height:1.4}.empresa b{color:var(--navy)}'
      + 'footer{text-align:center;font-size:12.5px;color:var(--ink-soft);padding:0 0 30px}footer b{color:var(--navy)}'
      + '@media(max-width:720px){.hero-in{grid-template-columns:1fr}.plan-ic{width:150px;height:150px;margin:0 auto;order:-1}.plan-ic svg{width:110px;height:110px}.hero{text-align:center}.hero h1{font-size:27px}'
      + '.instala,.jefe{flex-direction:column;align-items:flex-start}.mes{grid-template-columns:1fr}.mes .ti ul{grid-template-columns:1fr}.top{flex-wrap:wrap}.comic,.costos{grid-template-columns:1fr}.vs{grid-template-columns:1fr}.camino{grid-template-columns:1fr 1fr;gap:20px}.camino::before{display:none}h2{font-size:22px}}'
      + '@page{size:A4;margin:10mm}'
      + '@media print{*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{background:#fff}.wa{display:none}'
      + 'section{padding:22px 0}.tile,.panel,.cost,.inv-row,.porque li,.paso,.total,.ademas,.vs,.consejos li,.cierre,h2,.mes,.horario,.depto,.sigue,.instala,.jefe,.camino{break-inside:avoid}h2{break-after:avoid}'
      + '.hero{padding:26px 0}.ataque,.trabajo{break-before:page}}';

    var shield = '<svg width="26" height="26" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2 L92 16 L92 52 C92 78 74 92 50 98 C26 92 8 78 8 52 L8 16 Z" fill="#0B3D66"/><polyline points="18,52 30,52 37,40 46,66 53,26 60,60 68,52 82,52" fill="none" stroke="#00C2D1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    var h = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">'
      + '<title>Tu plan SuricataOps · ' + esc(d.empresa) + '</title><style>' + css + '</style></head><body>'
      + '<header><div class="top"><div class="brand">' + shield + 'SuricataOps</div><div class="empresa"><b>' + EMPRESA.razon + '</b><br>RUC ' + EMPRESA.ruc + ' · Preparado el ' + fechaTxt + '</div></div></header>'

      + '<div class="hero"><div class="wrap hero-in"><div><div class="hola">Hola, ' + esc(d.nombre) + '</div>'
      + '<h1>Este es tu plan:<br>' + p.nombre + '</h1>'
      + '<p>Lo elegimos para <b>' + esc(d.empresa) + '</b> según lo que nos contaste. Aquí te explicamos por qué, qué incluye y qué te puede pasar si no te proteges.</p>'
      + '<div class="rub"><i style="color:' + acc[0] + '">' + ICON[r.id] + '</i>' + esc(r.n) + '</div></div>'
      + '<div class="plan-ic">' + (p.adv ? ICON_ADV : ICON_ECO) + '</div></div></div>'

      + '<section><div class="wrap"><div class="k">1 · ¿Por qué este plan?</div><h2>Te recomendamos el ' + p.nombre + ' porque…</h2><ul class="porque">' + porque + '</ul></div></section>'

      + '<section><div class="wrap"><div class="k">2 · Tu negocio hoy</div><h2>Esto es lo que vamos a cuidar</h2><div class="inv">'
      + fila(P.pc, d.pcs, 'Computadoras') + fila(P.pos, d.pos, 'POS / cajas') + fila(P.imp, d.imp, 'Impresoras') + fila(P.red, d.red, 'Equipos de red (router, switch, WiFi)')
      + '</div>' + (contaste ? '<h2 style="margin-top:26px;font-size:20px">Lo que nos contaste</h2>' + contaste : '') + '</div></section>'

      + '<section><div class="wrap"><div class="k">3 · Cómo te atendemos</div><h2>Como tener tu propio departamento de TI, completo</h2>'
      + '<div class="instala"><div class="c">' + P.visita + '</div><div><h3>Todo empieza con una instalación presencial</h3>'
      + '<p>Un operador de soporte de SuricataOps irá a tu local y se presentará con su identificación. En esa visita:</p><ol>'
      + '<li>Hace el <b>inventario</b> de tus equipos.</li>'
      + '<li>Instala el <b>sistema de tickets</b>: desde ahí tu personal pedirá soporte.</li>'
      + '<li>Instala el <b>sistema de soporte remoto</b>, para atenderte a distancia sin esperar una visita.</li></ol></div></div>'
      + '<h3 class="sub3">Así se atiende cada pedido</h3>'
      + '<div class="camino">' + flujo.map(function(f){ return '<div class="paso"><div class="c">' + f[0] + '</div><b>' + f[1] + '</b><span>' + f[2] + '</span></div>'; }).join('') + '</div>'
      + '<div class="horario"><h3>9 horas diarias asignadas a tu empresa</h3>' + reloj + '<ul>'
      + '<li><b>Tú eliges la hora de inicio</b> y desde ahí tienes 9 horas de servicio cada día.</li>'
      + '<li>Toda atención es <b>por ticket</b>: así nada se pierde y cada pedido queda registrado. No atendemos pedidos por WhatsApp ni por llamada.</li>'
      + '<li>El horario se puede <b>cambiar una vez al mes</b>; el cambio rige desde el mes siguiente.</li>'
      + '<li>Cada mes recibes tu <b>reporte</b> con los tickets atendidos y lo que recomendamos.</li></ul></div>'
      + '<div class="jefe"><div class="c">' + P.alarma + '</div><div><b>¿Tu ticket demora más de lo esperado?</b>'
      + '<span>Llama al jefe del área de soporte: <b class="tel">' + esc(EMPRESA.jefeTel) + '</b>. Ten a la mano el número de tu ticket.</span></div></div>'
      + '<div class="depto"><h3>Todas las áreas de TI trabajando para ti</h3><p>Sin contratar personal: con SuricataOps tu empresa tiene su departamento de TI completo.</p><div class="areas">'
      + areas.map(function(a){ return '<div><b>' + a[0] + '</b><span>' + a[1] + '</span></div>'; }).join('') + '</div></div>'
      + '</div></section>'

      + '<section><div class="wrap"><div class="k">4 · Qué hacemos por ti</div><h2>Lo que incluye tu plan cada mes</h2><div class="tiles">'
      + incluye.map(function(i){ return tile(i[0], i[1], i[2]); }).join('') + '</div></div></section>'

      + '<section class="ataque"><div class="wrap"><div class="k">5 · Si no te proteges</div><h2>Así sería un ataque real a ' + esc(r.n.toLowerCase().indexOf('otro') === 0 ? 'tu negocio' : 'un negocio como el tuyo') + ': ' + e.titulo.charAt(0).toLowerCase() + e.titulo.slice(1) + '</h2>'
      + '<div class="comic"><div class="panel">' + inicioIc + '<p>' + e.pasos[0] + '</p></div><div class="panel">' + P.bloqueo + '<p>' + e.pasos[1] + '</p></div><div class="panel">' + P.dinero + '<p>' + e.pasos[2] + '</p></div></div>'
      + '<h2 style="margin-top:30px;font-size:21px">¿Cuánto te costaría?</h2>'
      + '<div class="costos"><div class="cost">' + P.calendario + '<div><small>Días sin trabajar con normalidad</small><b>' + k.dias[0] + ' a ' + k.dias[1] + ' días</b></div></div>'
      + '<div class="cost">' + P.dinero + '<div><small>' + e.perdida + '</small><b>' + soles(k.ventasMin) + ' a ' + soles(k.ventasMax) + '</b></div></div>'
      + '<div class="cost">' + P.pc + '<div><small>Limpiar y recuperar tus ' + (d.pcs + d.pos + d.imp + d.red) + ' equipos</small><b>' + soles(k.recup) + '</b></div></div></div>'
      + '<div class="total"><span>Un solo ataque te podría costar</span><b>' + soles(k.min) + ' a ' + soles(k.max) + '</b></div>'
      + '<div class="ademas"><b>Y además, cosas que no tienen precio:</b><ul>' + e.extra.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul></div>'
      + '<p class="nota">Estimación referencial para un negocio como el tuyo (ingreso de ' + soles(k.venta) + ' por día y S/ 180 por computadora a recuperar). Cada caso es distinto; no incluye el rescate que piden los atacantes, que nunca recomendamos pagar.</p>'
      + '<div class="vs"><div class="vs-no"><h3>Sin plan</h3><ul><li>Te enteras cuando ya pasó</li><li>Pagas cada visita de emergencia</li><li>Sin copia, la información se pierde</li><li>Nadie sabe qué hacer</li></ul></div>'
      + '<div class="vs-si"><h3>Con tu ' + p.nombre + '</h3><ul><li>' + (p.adv ? 'Lo detectamos y actuamos' : 'Lo prevenimos con revisiones') + '</li><li>Un pago fijo al mes</li><li>' + (p.adv ? 'Copias probadas para volver rápido' : 'Te ayudamos a tener tus copias') + '</li><li>Un equipo que responde por ti</li></ul></div></div>'
      + '</div></section>'

      + '<section class="trabajo"><div class="wrap"><div class="k">6 · Plan de trabajo mes a mes</div><h2>Qué haremos en tu empresa cada mes</h2>'
      + '<p style="margin:-8px 0 18px;color:var(--ink-soft)">Este es el camino que sigue tu equipo TI de SuricataOps. Debajo de cada mes está la lista de tareas que verás reflejada en tus tickets y en tu reporte.</p>'
      + trabajo.map(function(m){ return '<div class="mes"><div class="mes-ic"><div class="c">' + m.ic + '</div><b>' + m.mes + '</b></div><div>'
          + '<h3>' + m.t + (m.mes === 'Mes 4' ? '<span class="solo">Plan avanzado</span>' : '') + '</h3><p>' + m.cli + '</p>'
          + '<div class="ti"><small>Tareas del equipo TI</small><ul>' + m.ti.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul></div></div></div>'; }).join('')
      + '<div class="sigue"><b>Y después:</b> ' + sigue + '</div></div></section>'

      + '<section><div class="wrap"><div class="k">7 · Hoy mismo, gratis</div><h2>5 cosas que puedes hacer ya</h2><ol class="consejos">'
      + '<li>Activa la <b>verificación en dos pasos</b> en tu WhatsApp y en tu correo.</li>'
      + '<li>No abras archivos ni enlaces que no esperabas, aunque parezcan de SUNAT, un banco o un proveedor.</li>'
      + '<li>Cambia la clave de la WiFi y del router si nunca la cambiaste.</li>'
      + '<li>Guarda una copia de tu información importante en un disco que <b>no</b> quede conectado a la PC.</li>'
      + '<li>Que cada persona tenga su propia clave; no compartan una sola para todo.</li></ol></div></section>'

      + '<div class="wrap"><div class="cierre"><h2>¿Empezamos?</h2><p>Tu asesor te enviará el precio de tu ' + p.nombre + '. Si tienes dudas antes de contratar, escríbele: te explicamos sin tecnicismos. Ya como cliente, todo tu soporte será por tickets.</p>'
      + '<a class="wa" href="https://wa.me/' + WHATSAPP_NUMBER + '">Habla con tu asesor</a></div></div>'
      + '<footer><b>' + EMPRESA.razon + '</b> · RUC ' + EMPRESA.ruc + '<br>Servicios TI &amp; Ciberseguridad para MYPEs · Documento preparado para ' + esc(d.empresa) + '</footer>'
      + '</body></html>';
    return h;
  }

  window.SuricataPlanes = {
    WHATSAPP_NUMBER: WHATSAPP_NUMBER, EMPRESA: EMPRESA, ICON: ICON, ICON_ECO: ICON_ECO, ICON_ADV: ICON_ADV, ACC: ACC, COMUNES: COMUNES, RUBROS: RUBROS,
    rubroPorId: rubroPorId, plan: plan, mensaje: mensaje, urlWhatsApp: urlWhatsApp, leerMensaje: leerMensaje,
    propuesta: propuesta, nombres: nombres, costo: costo
  };
})();
