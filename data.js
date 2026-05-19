// ============================================================
// DATA — Anexo A-01 (Catálogo) + A-02 (Límites de intervención)
// ADIF-IT-301-001-VIA-27 Rev. 2 · Abril 2024
// ============================================================

const DATA = [
  {
    id: 'carril', name: 'CARRIL', icon: '🛤️',
    groups: [
      { name: 'Cabeza de carril — Desgaste ondulatorio', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Onda corta o larga muy acusado. Ruido y vibraciones.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Onda corta o larga con o sin impacto acústico y vibraciones.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Desgaste en formación.' },
      ]},
      { name: 'Cabeza de carril — Picaduras u otros defectos superficiales', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Más de 4 huellas en menos de 1 m con profundidad superior a 3 mm.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Menos de 4 huellas en menos de 1 m con profundidad superior a 3 mm.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Pequeños picotazos en rodadura con profundidad inferior a 3 mm.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Picotazos esporádicos con profundidad inferior a 3 mm.' },
      ]},
      { name: 'Cabeza de carril — Patinazos', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Marcas de rodadura muy acusadas. Profundidad > 10 mm.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Marcas de rodadura acusadas. 5 mm < Prof < 10 mm.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Marcas de rodadura acusadas. Prof < 5 mm.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Marcas de rodadura.' },
      ]},
      { name: 'Cabeza de carril — Juntas', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Apertura > 50 mm.' },
        { level: 'IL',  state: 'INCORRECTO', obs: '5 mm < Apertura < 50 mm.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Apertura < 5 mm.' },
      ]},
      { name: 'Cabeza de carril — Roturas / Fisuras', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Plena vía o estación con vel. > 30 km/h.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Estación con vel. < 30 km/h.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Vía de estacionamiento o carril embebido.' },
      ]},
      { name: 'Cabeza de carril — Soldaduras', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Bache en soldadura. Plena vía con valores superiores a 1 mm.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Bache en soldadura. Plena vía o estación v > 50 km/h.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Bache en soldadura. Plena vía o estación v < 50 km/h.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Coincidencia de soldadura con traviesa.' },
      ]},
      { name: 'Bridas', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Ausencia de bridas o rotura de las existentes.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Bridas sueltas o con apriete deficiente en más de 3 barras consecutivas.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Bridas sueltas o con apriete deficiente en menos de 3 barras consecutivas.' },
      ]},
      { name: 'Alma', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Presencia de pliegues o marcas de posibles fisuras horizontales.' },
        { level: 'IAL', state: 'INCORRECTO', obs: 'Presencia de corrosión y/o disminución de sección observable a simple vista (en longitud superior a 1 metro).' },
      ]},
      { name: 'Patín de carril', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Corrosión.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Desgaste en formación.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Deformaciones leves.' },
      ]},
      { name: 'Cara activa y cabeza de carril — Desgaste vertical y/o lateral', tolRef: 'carril-desgaste', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Rebabas > 1 cm en borde activo y/o aplastamiento de la cabeza > 2 cm (con flexómetro).' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Rebabas 0,5 < r < 1 cm y/o aplastamiento 1,5 < r < 2 cm (con flexómetro).' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Rebabas < 0,5 cm y/o aplastamiento < 1,5 cm (con flexómetro).' },
      ]},
      { name: 'Cabeza de carril — Presencia de óxido', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Evidencias de problemas de ocupación de circuitos de vía.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'No existen problemas de ocupación de circuitos.' },
      ]},
      { name: 'Cabeza de carril — Presencia de polvo o suciedad', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Evidencias de problemas de ocupación de circuitos de vía.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'No existen problemas de ocupación de circuitos.' },
      ]},
    ]
  },
  {
    id: 'traviesas', name: 'TRAVIESAS', icon: '🪵',
    groups: [
      { name: 'Hormigón (bibloque o monobloque) — Rotura', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Traviesa rota (partida o fisurada en toda su longitud transversal o longitudinal) > 5 traviesas consecutivas.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Traviesa rota < 5 traviesas consecutivas.' },
      ]},
      { name: 'Hormigón — Fisura / Desconchón', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Fisuras medida con galga de 1 mm > 20 traviesas / 100 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Fisura o desconchón con armadura vista ≥ 1 traviesa.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Fisuras medida con galga de 1 mm ≤ 20 traviesas / 100 m.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Desconchón sin armadura vista de más de 15 cm > 20 traviesas / 100 m.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Daño superficial indefinido, o fisuras con 1 mm > apertura ≥ 0,3 mm > 20 traviesas / 100 m.' },
      ]},
      { name: 'Hormigón — Mala colocación', tolRef: 'traviesas-distancia', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Falta de traviesa o espacio entre traviesas > 70 cm en > 5 trav / 100 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Traviesa girada o mal colocada. > 20 trav / 50 m.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Traviesa girada o mal colocada. < 20 trav / 50 m.' },
      ]},
      { name: 'Madera — Estado de la traviesa', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Mal estado general con pérdida de sección > 20 trav / 100 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Mal estado general con pérdida de sección < 20 trav / 100 m.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Mal estado de traviesas aisladas.' },
      ]},
      { name: 'Madera — Mala colocación', tolRef: 'traviesas-distancia', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Falta de traviesa o espacio entre traviesas > 70 cm en > 5 trav / 100 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Traviesa girada o mal colocada. > 20 trav / 50 m.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Traviesa girada o mal colocada. < 20 trav / 50 m.' },
      ]},
    ]
  },
  {
    id: 'balasto', name: 'BALASTO', icon: '🪨',
    groups: [
      { name: 'Contaminación de balasto', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: '> 50 m con afloramiento de barro.' },
        { level: 'IL',  state: 'INCORRECTO', obs: '< 50 m con afloramiento de barro.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Acumulación de agua.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Zonas contaminadas afectando a 3 traviesas o huecos entre traviesas ("palomitas").' },
      ]},
      { name: 'Insuficiencia de balasto (Red B, C, D y E)', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Hombro de banqueta H < 40 cm en longitud > 10 m (ibérico/estándar); o H < 30 cm en > 10 m (métrico). Medir desde borde de cabeza de traviesa.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Hombro H < 40 cm en longitud < 10 m (ibérico/estándar); o H > 30 cm en < 10 m (métrico).' },
        { level: 'AL',  state: 'CORRECTO',   obs: '40 cm < H < 50 cm en > 10 m (ibérico/estándar); o 30 cm < H < 40 cm en > 10 m (métrico).' },
      ]},
      { name: 'Insuficiencia de balasto (Red A)', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Hombro de banqueta H < 45 cm en cualquier longitud. Medir desde borde de cabeza de traviesa.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Hombro 55 cm < H ≤ 45 cm en cualquier longitud.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Hombro 55 cm ≤ H < 65 cm en cualquier longitud.' },
      ]},
      { name: 'Exceso de banqueta (> 1,3 m)', defects: [
        { level: 'IL',  state: 'INCORRECTO', obs: '> 50 m.' },
        { level: 'AL',  state: 'CORRECTO',   obs: '< 50 m.' },
      ]},
      { name: 'Presencia de balasto en cara superior de traviesa (Líneas Tipo A)', defects: [
        { level: 'IL',  state: 'INCORRECTO', obs: '> 100 m con balasto por encima de la cara superior de la traviesa.' },
        { level: 'AL',  state: 'CORRECTO',   obs: '> 100 m con balasto al nivel de la cara superior de la traviesa.' },
      ]},
      { name: 'Presencia de vegetación', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Presencia de vegetación en toda la plataforma > 50 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Presencia de vegetación en toda la plataforma < 50 m.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Vegetación esporádica en márgenes y/o entrevía.' },
      ]},
    ]
  },
  {
    id: 'sujeciones', name: 'SUJECIONES', icon: '🔩',
    groups: [
      { name: 'Posición incorrecta (placas, acodadas, tirafondos, tornillos…)', tolRef: 'sujeciones-apriete', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Más de 5 traviesas consecutivas con alguna sujeción deficiente por traviesa.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Entre 3 y 5 traviesas consecutivas con alguna sujeción deficiente por traviesa.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Menos de 3 traviesas consecutivas con alguna sujeción deficiente por traviesa.' },
      ]},
      { name: 'Par de apriete', tolRef: 'sujeciones-apriete', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Más de 5 traviesas consecutivas con alguna sujeción deficiente por traviesa.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Entre 3 y 5 traviesas consecutivas con alguna sujeción deficiente por traviesa.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Menos de 3 traviesas consecutivas con alguna sujeción deficiente por traviesa.' },
      ]},
      { name: 'Extraviada', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Más de tres traviesas consecutivas con alguna sujeción deficiente por traviesa.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Aislada.' },
      ]},
    ]
  },
  {
    id: 'geometria', name: 'GEOMETRÍA DE VÍA', icon: '📐',
    groups: [
      { name: 'Ancho de vía', tolRef: 'geometria-nav', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Tolerancias según NAV 3-0-5.2 en función de la velocidad de la línea.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Tolerancias según NAV 3-0-5.2 en función de la velocidad de la línea.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Tolerancias según NAV 3-0-5.2 en función de la velocidad de la línea.' },
      ]},
      { name: 'Defecto de alineación en planta (garrotes, etc.)', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Longitud del defecto > 5 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Longitud del defecto < 5 m.' },
      ]},
      { name: 'Defecto de nivelación en alzado (bache)', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Longitud del defecto > 5 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Longitud del defecto < 5 m.' },
      ]},
      { name: 'Vía en placa — Fisuras o grietas en losa', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Con deformación de vía observable a simple vista y/o aparición de material a través de la grieta (agua, finos, etc.).' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Fisuras o grietas sin aparición de material, pero con deformación de vía observable.' },
      ]},
      { name: 'Vía en placa — Defectos en equipamiento de vía', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Material y/o componentes (fijaciones, traviesas, carril…) afectados en longitud > 5 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Material y/o componentes afectados en longitud < 5 m.' },
      ]},
    ]
  },
  {
    id: 'cerramientos', name: 'CERRAMIENTOS', icon: '🚧',
    groups: [
      { name: 'Estado del vallado', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Falta de vallado en zonas donde sea necesario, cortes, desperfectos en longitud > 5 m.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Cortes, desperfectos en longitud < 5 m.' },
      ]},
    ]
  },
  {
    id: 'drenajes', name: 'DRENAJES', icon: '💧',
    groups: [
      { name: 'Cunetas y/o bajantes', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Cunetas y/o bajantes aterradas en toda su sección. Drenaje longitudinal en estado deficiente.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Cunetas y/o bajantes aterradas parcialmente. Pendientes de limpieza.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Acumulación puntual de tierras o vegetación en drenajes.' },
      ]},
      { name: 'Drenajes transversales', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Drenajes transversales aterrados en toda su sección. Estado deficiente.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Drenajes transversales aterrados parcialmente. Pendientes de limpieza.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Acumulación puntual de tierras o vegetación.' },
      ]},
    ]
  },
  {
    id: 'desmontes', name: 'DESMONTES', icon: '⛰️',
    groups: [
      { name: 'Deficiente estado apreciable', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Chineo, presencia de bloques sueltos en margen de la vía.' },
      ]},
    ]
  },
  {
    id: 'terraplenes', name: 'TERRAPLENES', icon: '🏔️',
    groups: [
      { name: 'Deficiente estado apreciable', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Deslizamientos, afección de actividades agrícolas.' },
      ]},
    ]
  },
  {
    id: 'puentes', name: 'PUENTES', icon: '🌉',
    groups: [
      { name: 'Deficiente estado apreciable', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Daños evidentes sobre la infraestructura. Defectos apreciables a simple vista en paramentos o estructura.' },
      ]},
    ]
  },
  {
    id: 'muros', name: 'MUROS', icon: '🧱',
    groups: [
      { name: 'Deficiente estado apreciable', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Desplomes evidentes. Mal funcionamiento de mechinales. Abombamientos.' },
      ]},
    ]
  },
  {
    id: 'tuneles', name: 'TÚNELES', icon: '🕳️',
    groups: [
      { name: 'Deficiente estado apreciable', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Abombamientos de hastiales, desprendimientos en interior y en los taludes de los emboquilles.' },
      ]},
    ]
  },
  {
    id: 'pasos-superiores', name: 'PASOS SUPERIORES', icon: '🌁',
    groups: [
      { name: 'Deficiente estado apreciable', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Daños evidentes. Defectos apreciables a simple vista en paramentos o estructura y posibilidad de caída de elementos a la vía. Inspección básica incluida según REVINFE-23 (Orden TMA/698/2023).' },
      ]},
    ]
  },
  {
    id: 'estaciones', name: 'ESTACIONES', icon: '🚉',
    groups: [
      { name: 'Estado de bordes de andén', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Posibilidad de caída de elementos a la vía.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Mejora del estado de las instalaciones.' },
      ]},
      { name: 'Vías de estacionamiento en estado deficiente', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Posibilidad de que se produzcan incidencias por el estado de la vía.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Necesidades de mejora en las vías de estacionamiento.' },
      ]},
    ]
  },
  {
    id: 'pasos-nivel', name: 'PASOS A NIVEL ENTRE ANDENES', icon: '🚸',
    groups: [
      { name: 'Estado del entarimado y cartelones de silbar', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Mal estado del entarimado. Problemas en traviesas, Strail, carriles o contracarriles que afectan a la geometría de la vía.' },
        { level: 'IAL', state: 'INCORRECTO', obs: 'Ausencia de los cartelones de silbar.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Estado del entarimado aconseja planificar actuaciones de mantenimiento.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Mala colocación de los cartelones. Herrajes, estado general deteriorado, etc.' },
      ]},
    ]
  },
  {
    id: 'limpieza', name: 'LIMPIEZA DEL ENTORNO FERROVIARIO', icon: '🌿',
    groups: [
      { name: 'Obstáculos en la zona de peligro', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Presencia de elementos que pueden invadir el gálibo ferroviario.' },
      ]},
      { name: 'Obstáculos en la zona de seguridad', defects: [
        { level: 'IL',  state: 'INCORRECTO', obs: 'Presencia de elementos en las proximidades de la caja de la vía.' },
      ]},
      { name: 'Presencia de vegetación en márgenes invadiendo gálibo', defects: [
        { level: 'IL',  state: 'INCORRECTO', obs: 'Presencia de vegetación a desbrozar.' },
      ]},
      { name: 'Obstáculos fuera de la plataforma', defects: [
        { level: 'AL',  state: 'CORRECTO',   obs: 'Elementos que pudieran poner en peligro la seguridad de las circulaciones.' },
      ]},
      { name: 'Cartelones — Estado y visibilidad', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Señalización en mal estado o con falta de reflectancia.' },
        { level: 'IAL', state: 'INCORRECTO', obs: 'Señalización mal ubicada conforme a normativa en vigor.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Señales pendientes de retirar o poner en servicio.' },
      ]},
      { name: 'Piquetes de vía', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Ausencia del piquete de vía en desvíos.' },
        { level: 'IAL', state: 'INCORRECTO', obs: 'Mala ubicación conforme a normativa en vigor.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Materiales en mal estado.' },
      ]},
    ]
  },
  {
    id: 'otros', name: 'OTROS', icon: '➕',
    groups: [
      { name: 'Defecto no catalogado', defects: [
        { level: 'IAL', state: 'INCORRECTO', obs: 'Defecto a describir en el campo de observaciones de la hoja de control.' },
        { level: 'IL',  state: 'INCORRECTO', obs: 'Defecto a describir en el campo de observaciones de la hoja de control.' },
        { level: 'AL',  state: 'CORRECTO',   obs: 'Defecto a describir en el campo de observaciones de la hoja de control.' },
      ]},
    ]
  },
];

// ============================================================
// TOLERANCIAS — Anexo A-02 Rev. 2
// ============================================================
const TOLERANCES = {
  'carril-desgaste': {
    title: 'DESGASTE DE CARRIL · ANCHO IBÉRICO / MIXTO / ESTÁNDAR',
    sub: 'Valores en mm. N/A: no aplicable a ese tipo de carril a esa velocidad.',
    headers: ['V (km/h)', 'V.60', 'V.54', 'V.45', 'L.60', 'L.54', 'L.45', 'T.60', 'T.54', 'T.45'],
    sections: [
      { level: 'AL', rows: [
        ['V≤80', '16,8', '15,2', '13,6', '9,6', '8,0', '6,4', '21,6', '19,2', '16,8'],
        ['80<V≤120', '16,0', '14,4', '12,8', '8,8', '7,2', '5,6', '20,0', '17,6', '15,2'],
        ['120<V≤160', '14,4', '12,8', '11,2', '8,0', '6,4', '4,8', '18,4', '16,0', '13,6'],
        ['160<V≤200', '12,8', '9,3', 'N/A', '6,4', '5,6', 'N/A', '16,0', '14,4', 'N/A'],
        ['200<V≤230', '11,2', 'N/A', 'N/A', '5,6', 'N/A', 'N/A', '13,6', 'N/A', 'N/A'],
        ['230<V≤300', '8,0',  'N/A', 'N/A', '4,8', 'N/A', 'N/A', '10,4', 'N/A', 'N/A'],
        ['300<V≤360', '6,4',  'N/A', 'N/A', '4,8', 'N/A', 'N/A', '8,8',  'N/A', 'N/A'],
      ]},
      { level: 'IL', rows: [
        ['V≤80', '18,3', '16,5', '14,8', '10,4', '8,7', '7,0', '23,5', '20,9', '18,3'],
        ['80<V≤120', '17,4', '15,7', '13,9', '9,6', '7,8', '6,1', '21,7', '19,1', '16,5'],
        ['120<V≤160', '15,7', '13,9', '12,2', '8,7', '7,0', '5,2', '20,0', '17,4', '14,8'],
        ['160<V≤200', '13,9', '12,2', 'N/A', '7,0', '6,1', 'N/A', '17,4', '15,7', 'N/A'],
        ['200<V≤230', '12,2', 'N/A', 'N/A', '6,1', 'N/A', 'N/A', '14,8', 'N/A', 'N/A'],
        ['230<V≤300', '8,7', 'N/A', 'N/A', '5,2', 'N/A', 'N/A', '11,3', 'N/A', 'N/A'],
        ['300<V≤360', '7,0', 'N/A', 'N/A', '5,2', 'N/A', 'N/A', '9,6', 'N/A', 'N/A'],
      ]},
      { level: 'IAL', rows: [
        ['V≤80', '21', '19', '17', '12', '10', '8', '27', '24', '21'],
        ['80<V≤120', '20', '18', '16', '11', '9', '7', '25', '22', '19'],
        ['120<V≤160', '18', '16', '14', '10', '8', '6', '23', '20', '17'],
        ['160<V≤200', '16', '14', 'N/A', '8', '7', 'N/A', '20', '18', 'N/A'],
        ['200<V≤230', '14', 'N/A', 'N/A', '7', 'N/A', 'N/A', '17', 'N/A', 'N/A'],
        ['230<V≤300', '10', 'N/A', 'N/A', '6', 'N/A', 'N/A', '13', 'N/A', 'N/A'],
        ['300<V≤360', '8',  'N/A', 'N/A', '6', 'N/A', 'N/A', '11', 'N/A', 'N/A'],
      ]},
    ],
    note: 'V = desgaste vertical · L = lateral · T = total · Sufijo: tipo de carril en kg/m. En vías con juntas: diferencia máx. desgastes caras activas 2 mm; diferencia máx. altura rodadura 3 mm.'
  },
  'sujeciones-apriete': {
    title: 'SUJECIONES · PAR DE APRIETE',
    sub: 'Valores indicativos según Anexo A-02 §4.',
    headers: ['Condición', 'Nivel', 'Valor'],
    sections: [
      { level: 'IAL', rows: [
        ['> 5 traviesas consecutivas con par < 180 N·m', 'IAL', 'Actuación inmediata'],
        ['Deficiencias en colocación de fijaciones', 'IAL', 'Actuación inmediata'],
      ]},
      { level: 'IL', rows: [
        ['Defectos de geometría + par > 250 N·m', 'IL', 'Programar en < 30 días'],
      ]},
    ],
    note: 'Par mínimo recomendable de servicio: 180 N·m. Par excesivo (>250 N·m) junto con defectos geométricos requiere actuación programada en plazo ≤ 30 días.'
  },
  'traviesas-distancia': {
    title: 'TRAVIESAS · DISTANCIA Y ESCUADRADO',
    sub: 'Anexo A-02 §3.',
    headers: ['Parámetro', 'Nivel', 'Valor'],
    sections: [
      { level: 'IAL', rows: [
        ['Distancia entre traviesas (d) en > 5 trav / 100 m', 'IAL', 'd > 70 cm'],
      ]},
      { level: 'IL', rows: [
        ['Escuadrado (giradas o mal colocadas) > 20 trav / 50 m', 'IL', '0 ± 10 cm'],
      ]},
    ],
    note: 'Cadencia nominal de referencia: 60 cm entre traviesas.'
  },
  'geometria-nav': {
    title: 'GEOMETRÍA DE VÍA · LÍMITES POR VELOCIDAD',
    sub: 'Alabeo y variación de ancho según Anexo A-02 §1 (líneas tráfico mixto). Para el resto de parámetros: ver NAV 3-0-5.2 tablas 1-7.',
    headers: ['V (km/h)', 'Alab.5m', 'Alab.9m', 'Var.Anc.D1'],
    sections: [
      { level: 'AL', rows: [
        ['V≤80','4','3,1','9'],
        ['80<V≤120','4','3,1','8'],
        ['120<V≤160','4','3,1','7'],
        ['160<V≤200','4','3,1','6'],
        ['200<V≤230','3','3','5'],
        ['230<V≤300','3','3','4'],
        ['300<V≤360','3','3','3'],
      ]},
      { level: 'IL', rows: [
        ['V≤80','5','3,6','11,2'],
        ['80<V≤120','5','3,6','10'],
        ['120<V≤160','5','3,6','8,7'],
        ['160<V≤200','5','3,6','7,5'],
        ['200<V≤230','4','3,5','6,2'],
        ['230<V≤300','4','3,5','5'],
        ['300<V≤360','4','3,5','3,7'],
      ]},
    ],
    note: 'Niveles IAL para alabeo/var.ancho y resto de parámetros (nivelación longitudinal, alineación, ancho): consultar NAV 3-0-5.2 tablas 1-7 (AE, AI). Para RAM (ancho métrico): tablas 8-10. Vías no generales: tabla 11. Si la medición con carro auscultador manual difiere > 15% del tabulado, comunicar a la Gerencia de Área de Vía.'
  }
};
