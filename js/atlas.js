(() => {
  const byId = id => document.getElementById(id);
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const inline = value => escape(value)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([LF])(\d+)\]/g, (label, family, number) => {
      const index = Number(number) + (family === 'F' ? 5 : 0);
      return '<a href="#archivo/fuente-' + index + '">' + label + '</a>';
    });
  const figures = {
    '01_mapa_territorio': ['01_mapa_territorio.webp', 'Relieve y enclaves de la Campiña', 'Cartografía de referencia actual · MDT IGN–CNIG y síntesis del proyecto.'],
    '02_coras_IECA': ['02_coras_IECA.webp', 'Coras de al-Ándalus en el siglo X', 'Síntesis historiográfica regional · IECA, p. 64.'],
    '03_distritos_IECA': ['03_distritos_IECA.webp', 'Distritos de la cora de Córdoba', 'Síntesis historiográfica regional · IECA, p. 65.'],
    '04_perfiles_mdt': ['04_perfiles_mdt.webp', 'Cuatro perfiles del terreno entre lugares de referencia', 'Cortes rectos del terreno actual · MDT IGN–CNIG.'],
    '06_bote_califal': ['06_bote_califal.webp', 'Recipiente cilíndrico califal de marfil tallado', '<a href="https://www.metmuseum.org/art/collection/search/471973">The Metropolitan Museum of Art · 1970.324.5</a>.'],
    '09_sombra_solar': ['09_sombra_solar.webp', 'Longitud de la sombra al mediodía según la estación', 'Modelo geométrico a la latitud de Aguilar.'],
    '10_intervalo_zonar': ['10_intervalo_zonar.webp', 'Banda temporal de interpretación del registro de Zóñar', 'El intervalo ambiental abarca múltiples generaciones. Consulta las referencias de Zóñar en la biblioteca.'],
    '11_viario_IECA': ['11_viario_IECA.webp', 'Redes viarias medievales en la síntesis del IECA', 'Comparación de fuentes de los siglos X y XII · IECA, pp. 158–159.'],
    'cotas': ['cotas.svg', 'Comparación de cotas contemporáneas', 'Gráfico del dossier Atlas 970 · Referencias topográficas actuales.'],
    'calendario': ['calendario.svg', 'Doce meses del calendario cordobés', 'Lectura del Calendario de Córdoba de 961 · Dossier Atlas 970.'],
    'ciclo_cal': ['ciclo_cal.svg', 'Transformaciones químicas en el ciclo de la cal', 'Esquema didáctico · Dossier Atlas 970.']
  };
  const summaries = [
    'Sigue las pendientes y el agua para entender cómo se habita una campiña.',
    'Un nombramiento, una recepción y las preguntas que quedan entre ambas fechas.',
    'Los nombres guardan pistas. La arqueología permite preguntar dónde y desde cuándo.',
    'La corte, el campo y la ciudad formaban una red de trabajo y poder.',
    'El Calendario de Córdoba abre doce ventanas a las labores del año.',
    'Un recipiente guarda huellas de la técnica, del trabajo y de quién podía encargarlo.',
    'La cultura escrita conserva algunas vidas. Sus silencios también merecen una pregunta.',
    'Captar, elevar y conducir el agua exigía resolver problemas de energía y de relieve.',
    'Traducir, observar y medir eran formas de investigar.',
    'En Zóñar, el sedimento conserva indicios de cambios ambientales a lo largo de generaciones.',
    'Compara itinerarios históricos con perfiles medidos sobre el terreno actual.',
    'Muros, reparaciones y estratos cuentan historias de épocas distintas.',
    'Sigue el rastro de una afirmación hasta el documento, el objeto o la medición.'
  ];
  const themes = [
    ['territorio','Territorio'],['gobierno','Organización'],['asentamientos','Asentamientos'],['sociedad','Sociedad'],
    ['agricultura','Calendario'],['objetos','Cultura material'],['escritura','Cultura escrita'],['tecnologia','Tecnología'],
    ['saberes','Saberes'],['ambiente','Paisaje'],['caminos','Comunicaciones'],['arqueologia','Arqueología'],['fuentes','Fuentes']
  ];
  const covers = [null,null,null,null,null,'06_bote_califal',null,null,null,null,null,null,null];
  const links = {
    1: ['atlas','Explorar las capas del territorio'],
    4: ['sala/5','Consultar el calendario agrícola de 961'],
    5: ['ciencia/agua/acequia','Seguir el agua de una acequia'],
    8: ['ciencia/agua','Resolver el abastecimiento de dos parcelas'],
    9: ['ciencia/cielo','Realizar una observación solar'],
    10: ['ciencia/zonar','Investigar el testigo de Zóñar'],
    11: ['atlas','Explorar el relieve y los caminos'],
    13: ['archivo','Consultar el archivo documental']
  };
  const refs = [[4,5],[1,6],[1,6,8],[9,12],[12],[18],[15,16,19],[9,17],[12,20],[13,14],[2,3,4],[6,7],[]];
  const art = key => {
    const [file, alt, credit] = figures[key];
    return '<figure><a href="recursos/' + file + '"><img src="recursos/' + file + '" alt="' + escape(alt) + '"></a><figcaption>' + credit + '</figcaption></figure>';
  };
  const looseFigure = (src, alt, credit) => '<figure><img src="' + src + '" alt="' + escape(alt) + '"><figcaption>' + credit + '</figcaption></figure>';
  function territoryExhibit(title, intro, points, figureHtml, evidence, learn, cta) {
    return '<section class="feature territory-immersive">'
      + '<div class="territory-copy"><p class="eyebrow">Museo inmersivo · Sala 1</p><h2>' + escape(title) + '</h2><p class="territory-intro">' + intro + '</p>'
      + '<ul class="territory-points">' + points.map(point => '<li>' + point + '</li>').join('') + '</ul>'
      + '<div class="territory-foot"><div><h3>Lo que nos cuenta esta prueba</h3><p>' + evidence + '</p></div><div><h3>Una clave para comprender el paisaje</h3><p>' + learn + '</p></div></div>'
      + (cta ? '<a class="primary" href="#' + cta[0] + '">' + cta[1] + '</a>' : '') + '</div>'
      + '<div class="territory-figure">' + figureHtml + '</div></section>';
  }
  function renderTerritoryExplorer(parent) {
    const modes = [
      {
        id:'relieve', label:'Relieve y cotas',
        title:'El relieve no es un decorado: organiza la vida del territorio',
        intro:'La Campiña combina lomas, cerros y corredores suaves. Esa forma del terreno condiciona la visibilidad, el drenaje y el esfuerzo necesario para desplazarse.',
        points:[
          '<strong>Bulay</strong> ocupa una posición elevada sobre su entorno inmediato.',
          'Entre <strong>Santaella (245 m)</strong> y el cerro del <strong>Macho (682 m)</strong> hay <strong>437 m</strong> de diferencia altitudinal.',
          'La topografía actual ayuda a formular preguntas, pero no equivale por sí sola a un mapa del poblamiento de 970.'
        ],
        evidence:'Las cotas y las posiciones se obtienen del modelo digital del terreno actual. Sirven para reconstruir condiciones físicas, no para probar funciones históricas sin apoyo documental.',
        learn:'Distinguir altitud, desnivel y pendiente; comparar emplazamientos; comprender por qué unas posiciones ofrecen más control visual que otras.',
        figure: art('cotas'),
        cta:['atlas','Explorar el atlas topográfico']
      },
      {
        id:'agua', label:'Agua visible e invisible',
        title:'El agua no solo corre en los ríos: también se infiltra, se almacena y reaparece',
        intro:'Guadalquivir, Genil, Cabra y Guadajoz forman el gran contexto fluvial. Pero las lagunas endorreicas recuerdan que parte del agua queda retenida en cuencas cerradas y en acuíferos subterráneos.',
        points:[
          'En <strong>Zóñar</strong>, la geología favorece la circulación subterránea y la aportación de agua a la cubeta.',
          'La evaporación concentra sales y puede favorecer la precipitación de minerales, como el <strong>yeso</strong>.',
          'Un balance hídrico moderno ayuda a explicar procesos, pero no debe trasladarse automáticamente al año 970.'
        ],
        evidence:'Los mapas hidrológicos y la clasificación de lagunas son contemporáneos. Funcionan como marco físico para interpretar el pasado cuando se combinan con otras pruebas.',
        learn:'Relacionar geología, escorrentía y almacenamiento subterráneo; entender por qué una laguna es un archivo natural y no solo una masa de agua.',
        figure: looseFigure('cartografia/lagunas.webp','Relieve actual de la Campiña con las lagunas permanentes destacadas','Lagunas de Zóñar, Rincón y Amarga sobre relieve actual · elaboración del proyecto con datos DERA e IGN–CNIG.'),
        cta:['ciencia/agua','Pasar al laboratorio del agua']
      },
      {
        id:'perfiles', label:'Perfiles del terreno',
        title:'Un perfil revela lo que el mapa plano oculta',
        intro:'Dos trayectos pueden medir distancias parecidas y exigir esfuerzos muy distintos. El perfil del terreno convierte una línea del mapa en una secuencia de ascensos y descensos.',
        points:[
          'Los perfiles del dossier comparan <strong>Bulay</strong> con otros lugares de referencia de la Campiña.',
          'Una misma distancia horizontal puede ocultar pendientes muy diferentes.',
          'Para reconstruir un camino medieval hay que añadir fuentes históricas: el relieve por sí solo no demuestra un itinerario.'
        ],
        evidence:'Los perfiles se calculan a partir del terreno actual. Son útiles para estudiar dificultad física, accesos y corredores, siempre que se distingan de las trazas históricas.',
        learn:'Leer un corte topográfico; relacionar distancia, pendiente y esfuerzo; comprender por qué el trazado más corto no siempre es el más viable.',
        figure: art('04_perfiles_mdt'),
        cta:['sala/11','Conectar con la sala de caminos']
      },
      {
        id:'memoria', label:'Memoria ambiental',
        title:'El paisaje conserva memoria de larga duración',
        intro:'Los sedimentos de Zóñar guardan capas que registran cambios en el ambiente. El año 970 no aparece como una foto fija, sino dentro de un intervalo ambiental más amplio.',
        points:[
          'Los estudios sedimentarios sitúan <strong>970</strong> dentro de un intervalo medieval interpretado como relativamente árido.',
          'Las capas permiten comparar materiales, sales y cambios de ambiente a lo largo de siglos.',
          'La fuerza del registro está en la serie completa: una sola capa no resume por sí sola toda la historia del lago.'
        ],
        evidence:'La cronología procede de estudios paleoambientales contemporáneos. Informa de tendencias y contextos, no del tiempo meteorológico exacto de un día o un año concreto.',
        learn:'Diferenciar acontecimiento, tendencia e intervalo; comprender cómo la geología y la geoquímica aportan pruebas sobre el paisaje histórico.',
        figure: art('10_intervalo_zonar'),
        cta:['ciencia/zonar','Investigar el archivo de Zóñar']
      }
    ];
    const host = document.createElement('section');
    host.className = 'feature territory-switch';
    host.innerHTML = '<div class="territory-switch-head"><div><p class="eyebrow">Claves para leer el paisaje</p><h2>Explora cuatro capas del territorio</h2><p>Selecciona una clave. Cada una muestra una evidencia visual, explica qué demuestra y qué puedes aprender con ella.</p></div><nav class="territory-tabs" aria-label="Claves del territorio"></nav></div><div id="territory-stage"></div>';
    parent.append(host);
    const nav = host.querySelector('.territory-tabs');
    const stage = host.querySelector('#territory-stage');
    const paint = mode => {
      stage.innerHTML = territoryExhibit(mode.title, mode.intro, mode.points, mode.figure, mode.evidence, mode.learn, mode.cta);
      [...nav.children].forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode.id)));
    };
    modes.forEach((mode,index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.mode = mode.id;
      button.innerHTML = '<strong>' + mode.label + '</strong><span>' + mode.title.split(':')[0] + '</span>';
      button.onclick = () => paint(mode);
      nav.append(button);
      if (!index) paint(mode);
    });
  }
  function renderTerritoryEvidence(parent) {
    const section = document.createElement('section');
    section.className = 'feature evidence-balance';
    section.innerHTML = '<div><p class="eyebrow">Rigor histórico</p><h2>¿Hasta dónde llegan las pruebas?</h2><p>La sala debe enseñar también a trabajar con prudencia. Esta comparación ayuda a distinguir entre una inferencia bien apoyada y una extrapolación injustificada.</p></div><div class="evidence-columns"><article><h3>Lo que podemos explicar</h3><ul><li>El <strong>relieve actual</strong> condiciona cómo circula el agua y el esfuerzo de los desplazamientos.</li><li>Las <strong>lagunas endorreicas</strong> muestran que parte del agua queda retenida en cuencas cerradas.</li><li>El registro de <strong>Zóñar</strong> permite situar 970 dentro de un contexto ambiental de larga duración.</li><li>Las cotas y perfiles sirven para comparar <strong>condiciones físicas</strong> entre lugares.</li></ul></article><article><h3>Preguntas que necesitan más pruebas</h3><ul><li>Que un cerro fuese <strong>automáticamente</strong> una posición defensiva en 970.</li><li>Que los <strong>cultivos actuales</strong> reproduzcan exactamente los del siglo X.</li><li>Que el balance hídrico moderno describa sin cambios la situación de 970.</li><li>Que una ruta topográficamente cómoda sea, por ello, un <strong>camino medieval demostrado</strong>.</li></ul></article></div>';
    parent.append(section);
  }

  function sections(raw) {
    const blocks = [];
    let current = null;
    for (const line of raw.split('\n').map(line => line.trim()).filter(Boolean)) {
      if (/^#{2,3} /.test(line)) {
        current = { title: line.replace(/^#+ /, ''), lines: [] };
        blocks.push(current);
      } else if (current) {
        current.lines.push(line);
      }
    }
    return blocks;
  }

  function paragraph(line, cover) {
    if (/^Texto de navegación\./.test(line)) return '';
    const image = line.match(/^!\[.*\]\(imagenes\/([\w]+)\.png\)$/);
    if (image) return image[1] !== cover && figures[image[1]] ? art(image[1]) : '';
    if (/^https?:\/\/[^\s]+$/.test(line)) {
      return '<p><a href="' + escape(line) + '">Consultar el documento</a></p>';
    }
    return '<p>' + inline(line) + '</p>';
  }


  function museumPanel(parent,title,lead,html){const e=document.createElement('section');e.className='feature museum-panel';e.innerHTML=`<p class="eyebrow">Una mirada al pasado</p><h2>${title}</h2><p>${lead}</p>${html}`;parent.append(e);return e;}
  function museumChoices(panel,items,render){const nav=panel.querySelector('.museum-options'),stage=panel.querySelector('.museum-stage');items.forEach((item,i)=>{const b=document.createElement('button');b.type='button';b.textContent=item[0];b.onclick=()=>{Array.from(nav.children).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));stage.innerHTML=render(item,i);};nav.append(b);});nav.firstElementChild.click();}
  function organizationMuseum(parent){
    const e=museumPanel(parent,'¿A quién pertenecía Bulay?','Dos noticias históricas, fechadas en 930 y 974, permiten acercarnos a la organización de Bulay durante la época omeya.','<div class="museum-options" aria-label="Cronología documental"></div><div class="museum-stage" aria-live="polite"></div>');
    museumChoices(e,[['930 · Reorganización','Bulay y sus dependencias','La investigación de Carbajo Cubero recoge el nombramiento de Saʿīd Abū l-Qāsim y la separación de Bulay y sus dependencias de Qabra.','La bibliografía histórica recoge una reorganización administrativa en 930.','No conocemos el perímetro ni la duración de esa reorganización.','https://helvia.uco.es/handle/10396/28433'],['970 · Nuestro horizonte','Cuarenta años después','Al-Ḥakam II gobierna el Califato. El año elegido para el atlas se sitúa entre las dos noticias.','En 970 Córdoba es la capital del Califato, bajo el gobierno de al-Ḥakam II.','No se conoce un documento que delimite la jurisdicción de Bulay en ese año.','https://tesauros.cultura.gob.es/tesauros/toponimiahistorica/1216528.html'],['974 · Recepción','Poley, Baena y Cabra','Una noticia de recepción califal menciona por separado a Poley, Baena y la cora de Cabra.','Las menciones diferenciadas en un acto posterior.','La recepción no demuestra fronteras ni continuidad administrativa desde 930.','https://helvia.uco.es/handle/10396/28433']],(a,i)=>`<div class="museum-split"><div><div class="museum-date">${a[0].slice(0,3)}</div><h3>${a[1]}</h3><p>${a[2]}</p><div class="museum-proof"><strong>Alcance de la fuente</strong><p>${a[3]}</p><strong>Pregunta abierta</strong><p>${a[4]}</p></div><a href="${a[5]}">Consultar la referencia documental →</a></div><div>${art('02_coras_IECA')}</div></div>`);
    const terms=[['Kūra · cora','Circunscripción territorial. Qabra da nombre a una de ellas; su cabecera y dependencias pueden cambiar.'],['Iqlīm · distrito','Distrito de alcance variable según el texto. No equivale necesariamente a un municipio moderno.'],['Madīna · ciudad','Núcleo urbano, como Qurṭuba; puede ejercer funciones de gobierno e intercambio.'],['Ḥiṣn · fortaleza','Enclave fortificado; Bulay es un caso documentado.'],['Qarya · alquería','Asentamiento rural. La identificación de una alquería concreta exige pruebas locales.']];
    const t=museumPanel(parent,'El vocabulario de un territorio','Estas categorías no forman una jerarquía universal ni equivalen a las divisiones actuales.','<div class="museum-options" aria-label="Conceptos territoriales"></div><div class="museum-stage" aria-live="polite"></div>');museumChoices(t,terms,a=>`<div class="museum-split"><div><h3>${a[0]}</h3><p>${a[1]}</p><p>Observa la escala de la síntesis del IECA y sus nombres históricos.</p><a href="#atlas">Explorar los enclaves →</a></div>${art('03_distritos_IECA')}</div>`);
  }
  const enclaveNarratives = [["Una fortaleza en la Campiña", "Bulay aparece en las noticias del conflicto entre el emir ʿAbd Allāh y ʿUmar ibn Ḥafṣūn hacia 891. En 930, ʿAbd al-Raḥmān III nombró gobernador a Saʿīd Abū l-Qāsim y separó la fortaleza y sus alfoces de la cora de Cabra. En 974 vuelve a aparecer en una recepción califal.", "La arqueología distingue fases de construcción; la planta conservada no es la fortaleza de 970. Las fuentes no permiten dibujar con precisión los límites de su territorio."], ["Una ciudad que dio nombre a una cora", "Qabra dio nombre a una circunscripción del territorio omeya. La investigación sobre Bayyāna documenta cambios de cabecera. La noticia de 974 todavía menciona la cora de Cabra.", "No conocemos la delimitación ni la capitalidad exactas en 970."], ["Una plaza fortificada y centro de gobierno", "Bayyāna aparece en las noticias de la rebelión de ʿUmar ibn Ḥafṣūn a finales del siglo IX. El estudio de Fátima Martín Escudero combina textos, arqueología y monedas y sitúa el traslado de la capitalidad de la cora a Baena a finales del siglo IX.", "Los cambios administrativos posteriores impiden trasladar automáticamente aquella situación a 970."], ["Un núcleo al sur de Qabra", "El mapa de coras del IECA sitúa al-Lusana en el entorno de la actual Lucena, al sur de Cabra. Su posición permite estudiar relaciones territoriales con la Campiña y las Subbéticas.", "El mapa no permite reconstruir la extensión ni la composición social de la población."], ["Un enclave hacia las Subbéticas", "La síntesis territorial del IECA identifica Lukk en el entorno de la actual Luque. Su posición oriental permite comparar la transición de la Campiña a las sierras.", "La extensión y las funciones exactas del núcleo en 970 requieren otras evidencias."], ["Un nombre y un distrito", "La bibliografía propone relacionar Uliyá con Montemayor. Los mapas del IECA distinguen Uliyat y Uliyat al-Kanbaniya.", "Identificar un nombre no equivale a delimitar su distrito ni localizar con certeza su cabecera."], ["Una identificación abierta", "Se ha propuesto relacionar al-Qalʿa con el entorno de Espejo. El nombre constituye una pista para estudiar el poblamiento fortificado.", "La identificación no es definitiva: el punto corresponde al núcleo moderno."], ["Una fortaleza de varias épocas", "La intervención arqueológica de 2009 recoge materiales califales de prospección y una referencia escrita del siglo X vinculada a Anzur.", "La torre conservada puede pertenecer a una fase almorávide posterior."], ["Los Paseíllos: un archivo arqueológico", "En Monturque se han estudiado contextos arqueológicos de cronologías diversas, entre ellos materiales atribuidos al intervalo de los siglos X–XII.", "Ese intervalo no demuestra ocupación en un año concreto; no se dispone aquí de posición arqueológica validada."], ["Una pista en la Campiña occidental", "Javier López Rider recoge el topónimo Shant-Yala y propone su relación con la organización territorial cordobesa. Las investigaciones del castillo se centran principalmente en fases posteriores.", "No se conoce su estatuto administrativo en 970."], ["La historia de un nombre", "La bibliografía recoge Rammla y discute su asociación con Uliyat al-Sahla. Las noticias documentales de 1259 y 1264 pertenecen a una época posterior.", "No se puede afirmar que existiera una villa de la misma extensión o categoría en 970."], ["La capital del Califato", "Qurṭuba era el centro político omeya en tiempos de al-Ḥakam II. Los caminos regionales conectaban la capital con otros territorios; al oeste se encontraba la ciudad palatina.", "La extensión de la medina y los arrabales requiere reconstrucción arqueológica sector por sector."], ["Una ciudad palatina en terrazas", "Madīnat al-Zahrāʾ fue fundada por ʿAbd al-Raḥmān III en el siglo X. El expediente patrimonial describe un recinto de unos 1.500 por 750 metros, con espacios palatinos en terrazas y una mezquita mayor a una cota inferior.", "Los restos visibles incluyen restauraciones modernas y distintas fases de construcción."]];
  const enclaveImages = ["01_mapa_territorio.webp", "02_coras_IECA.webp", "03_distritos_IECA.webp", "02_coras_IECA.webp", "01_mapa_territorio.webp", "03_distritos_IECA.webp", "03_distritos_IECA.webp", "01_mapa_territorio.webp", "11_viario_IECA.webp", "11_viario_IECA.webp", "03_distritos_IECA.webp", "02_coras_IECA.webp", "laboratorios/medina.jpg"];
  function publicEnclave(p,withImage=false){const i=Number(p.id.slice(1))-1;const a=enclaveNarratives[i];if(!a)return escape(p.referencia_actual);return `<h3>${escape(a[0])}</h3><p>${escape(a[1])}</p>${withImage?`<figure class="enclave-visual"><img src="recursos/${enclaveImages[i]}" alt="${i===12?'Restos actuales de Medina Azahara':'Mapa regional de referencia'}" onerror="this.hidden=true"><figcaption>${i===12?'Medina Azahara · Ana Rey, CC BY-SA 2.0':'Cartografía de contexto · IECA / IGN–CNIG, según el mapa'}</figcaption></figure>`:''}<details><summary>Qué sabemos y qué queda por investigar</summary><p>${escape(a[2])}</p><p>¿Cuántas personas vivían allí? Los documentos disponibles no permiten calcularlo para 970.</p></details>`;}
  function settlementsMuseum(parent){
    const e=museumPanel(parent,'Los nombres sobre el territorio','Descubre la historia de los asentamientos de la Campiña y su relación con Córdoba. Los puntos señalan lugares de referencia, no la extensión de las poblaciones medievales.','<div class="museum-maplayout"><div class="museum-minimap"><svg viewBox="0 0 1000 800" aria-label="Mapa interactivo de referencias espaciales"><image href="cartografia/relieve.webp" width="1000" height="800" preserveAspectRatio="none"/><g class="museum-marks"></g></svg><p>● Referencia histórica o arqueológica localizada · ◇ Referencia moderna, identificación abierta</p></div><div><label for="museum-place">Enclave</label><select id="museum-place"></select><div class="museum-place-detail" aria-live="polite"></div></div></div>');
    const sel=e.querySelector('select'),g=e.querySelector('.museum-marks'),out=e.querySelector('.museum-place-detail'),ns='http://www.w3.org/2000/svg';const bounds=[-5.394925700434313,37.265683473024495,-4.100697938530011,38.08314599582469];
    for(const p of enclaves970){sel.add(new Option(p.nombre_historico ? p.nombre_historico+' · '+p.referencia_actual:p.referencia_actual,p.id));const c=p.posicion||p.referencia;if(!c)continue;const x=1000*(c[0]-bounds[0])/(bounds[2]-bounds[0]),y=800*(bounds[3]-c[1])/(bounds[3]-bounds[1]);const m=document.createElementNS(ns,'g');m.dataset.id=p.id;m.setAttribute('role','button');m.setAttribute('tabindex','0');m.setAttribute('aria-label',p.referencia_actual);const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx',x);circle.setAttribute('cy',y);circle.setAttribute('r',12);circle.setAttribute('fill',p.posicion?'#f0d093':'#fff');circle.setAttribute('stroke','#263a32');circle.setAttribute('stroke-width',3);if(!p.posicion)circle.setAttribute('stroke-dasharray','4 3');m.append(circle);const label=document.createElementNS(ns,'title');label.textContent=p.referencia_actual;m.append(label);m.onclick=()=>{sel.value=p.id;update();};m.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();m.onclick();}};g.append(m);}
    function update(){const p=enclaves970.find(x=>x.id===sel.value);g.querySelectorAll('g').forEach(m=>{m.classList.toggle('selected',m.dataset.id===p.id);m.setAttribute('aria-pressed',String(m.dataset.id===p.id));});out.innerHTML=`<p class="eyebrow">${escape(p.referencia_actual)}</p><h2>${escape(p.posicion&&p.nombre_historico?p.nombre_historico:p.referencia_actual)}</h2>${publicEnclave(p,true)}<p><a href="${escape(p.fuente)}">Consultar investigación original →</a></p>${p.posicion||p.referencia?`<a href="#atlas/${p.id}">Localizar en el atlas →</a>`:''}`;}
    sel.onchange=update;update();
  }
  function societyMuseum(parent){
    const e=museumPanel(parent,'¿Quién sostiene una ciudad palatina?','La arquitectura monumental es la parte visible de una red de trabajo. Examina sus recursos y las personas que intervienen. El esquema muestra cómo se relacionaban los recursos y el trabajo, sin señalar rutas comerciales concretas.','<div class="museum-options" aria-label="Recursos y trabajo"></div><div class="museum-stage" aria-live="polite"></div>');
    museumChoices(e,[['Alimentos','Campo → abastecimiento → ciudad','La producción agrícola y ganadera sostiene a habitantes y trabajadores. El Calendario de Córdoba de 961 permite acercarse a las tareas estacionales, no cuantificar la producción local.','sala/5','Calendario agrícola'],['Agua','Captación → conducción → consumo','El abastecimiento requiere infraestructura, mantenimiento y conocimiento del relieve. Los surtidores de bronce conservados en Madīnat al-Zahrāʾ muestran la dimensión ornamental del agua.','ciencia/agua','Ingeniería hidráulica'],['Materiales','Extracción → taller → construcción','Piedra, madera, cal y cerámica requieren trabajo, herramientas, transporte y energía. Los materiales de una obra no acreditan automáticamente su cantera de origen.','ciencia/artesanos','Materiales y química'],['Personas','Autoridad → organización → trabajo','El estudio de los espacios residenciales palatinos distingue soberano y heredero, altos cargos, supervisores y personal de servicio. No constituye un censo. La libertad jurídica, el género y la riqueza también condicionaban las vidas.','sala/7','Mujeres y cultura escrita']],(a,i)=>`<div class="museum-split"><div><h3>${a[0]}</h3><div class="museum-chain">${a[1].split(' → ').map(x=>`<span>${x}</span>`).join('<b aria-hidden="true">→</b>')}</div><p>${a[2]}</p><a class="primary" href="#${a[3]}">${a[4]} →</a></div><figure><img src="${i===1?'recursos/laboratorios/ciervo.jpg':i===0?'recursos/calendario.svg':i===2?'recursos/ciclo_cal.svg':'recursos/06_bote_califal.webp'}" alt="${['Calendario de labores','Cervatillo califal de bronce','Transformaciones de la cal','Bote califal de marfil'][i]}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><p hidden>Fotografía local no disponible. <a href="https://commons.wikimedia.org/wiki/File:C%C3%B3rdoba_-_Museo_Arqueol%C3%B3gico_y_Etnol%C3%B3gico_6.jpg">Consultar original</a></p><figcaption>${['Esquema del calendario cordobés de 961','Zarateman · Wikimedia Commons; consultar manifiesto de laboratorios','Esquema propio del ciclo de la cal','Metropolitan Museum of Art · 1970.324.5 · dominio público'][i]}</figcaption></figure></div>`);
    const c=museumPanel(parent,'Una moneda tiene fecha, autoridad y lugar de acuñación','La numismática permite investigar el poder y los intercambios sin inventar precios ni salarios.','<div class="museum-split"><div class="museum-numismatica"><p>FICHA DE CATÁLOGO · MAN</p><strong>359 H</strong><p>969–970 d. C.</p><p>2004/117/28 · Dinar de oro</p><small>Datos del catálogo; no es una reproducción de la moneda.</small></div><div><h3>Una moneda del tiempo de al-Ḥakam II</h3><dl><dt>Autoridad</dt><dd>Al-Ḥakam II</dd><dt>Ceca</dt><dd>Madīnat al-Zahrāʾ</dd><dt>Metal catalogado</dt><dd>Oro; no se ha verificado su pureza analítica.</dd></dl><p>La ceca es el taller donde se fabricó la moneda. Su nombre no nos dice dónde acabó utilizándose. La pieza no prueba que circulara en un pueblo determinado.</p><a href="https://ceres.mcu.es/pages/ResultSearch?MuseumsRolSearch=9&MuseumsSearch=MAN%7C&hipertextSearch=1&search=simpleSelection&simpleSearch=0&txtSimpleSearch=Dinar">Consultar catálogo CERES →</a></div></div>');
  }


  const museumPhotos = {"medina": {"file": "Madinat al-Zahra.jpg", "author": "Ana Rey", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Madinat_al-Zahra.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Madinat_al-Zahra.jpg", "local": "recursos/laboratorios/medina.jpg", "caption": "Jardines y restos palatinos de Madīnat al-Zahrāʾ, fotografía de 2012. Estado actual, no reconstrucción de 970."}, "acueducto": {"file": "AquaVetus.jpg", "author": "Antonio Montilla Lucena", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:AquaVetus.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/b/ba/AquaVetus.jpg", "local": "recursos/laboratorios/acueducto.jpg", "caption": "Restos de la conducción romana Aqua Vetus recuperados en La Arruzafilla y expuestos en Córdoba. Evidencia de la infraestructura precedente, no fotografía de los arcos califales de Valdepuentes."}, "ciervo": {"file": "Córdoba - Museo Arqueológico y Etnológico 6.jpg", "author": "Zarateman", "license": "CC0", "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:C%C3%B3rdoba_-_Museo_Arqueol%C3%B3gico_y_Etnol%C3%B3gico_6.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/f/f8/C%C3%B3rdoba_-_Museo_Arqueol%C3%B3gico_y_Etnol%C3%B3gico_6.jpg", "local": "recursos/laboratorios/ciervo.jpg", "caption": "Cervatillo de bronce de Madīnat al-Zahrāʾ, Museo Arqueológico de Córdoba. Surtidor califal; su emplazamiento original no está establecido."}, "noria": {"file": "Noria de la Albolafia. Córdoba..JPG", "author": "Roberto Chamoso G", "license": "CC BY-SA 3.0 ES", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/es/", "page": "https://commons.wikimedia.org/wiki/File:Noria_de_la_Albolafia._C%C3%B3rdoba..JPG", "url": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Noria_de_la_Albolafia._C%C3%B3rdoba..JPG", "local": "recursos/laboratorios/noria.jpg", "caption": "Albolafia actual. Comparación tecnológica: la gran noria se vincula a una fase almorávide posterior, no a 970."}, "dioscorides": {"file": "Dioscorides00.jpg", "author": "Traductor e ilustrador árabe no identificados; Dioscórides, autor de la obra original", "license": "Dominio público", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/", "page": "https://commons.wikimedia.org/wiki/File:Dioscorides00.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Dioscorides00.jpg", "local": "recursos/laboratorios/dioscorides.jpg", "caption": "Ilustración de una vid en una copia árabe de Dioscórides, ca. 1200. Comparación documental posterior; no es el códice cordobés perdido."}, "alambique": {"file": "Alembic MET sf38-40-195d.jpg", "author": "The Metropolitan Museum of Art", "license": "CC0", "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:Alembic_MET_sf38-40-195d.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Alembic_MET_sf38-40-195d.jpg", "local": "recursos/laboratorios/alambique.jpg", "caption": "Alambique de vidrio soplado, siglos IX–XI; The Met, 38.40.195. Comparación oriental, no hallazgo de la Campiña."}, "rosa": {"file": "Rosa gallica kz03.jpg", "author": "Krzysztof Ziarnek, Kenraiz", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Rosa_gallica_kz03.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/7/78/Rosa_gallica_kz03.jpg", "local": "recursos/laboratorios/rosa.jpg", "caption": "Rosa gallica actual. Ejemplo botánico; la fuente medieval no identifica un cultivar concreto."}, "manzano": {"file": "Malus domestica flowers.jpg", "author": "Von.grzanka", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Malus_domestica_flowers.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Malus_domestica_flowers.jpg", "local": "recursos/laboratorios/manzano.jpg", "caption": "Flores del manzano cultivado, fotografía actual."}, "vid": {"file": "Vitis vinifera.jpg", "author": "Bangin", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Vitis_vinifera.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Vitis_vinifera.jpg", "local": "recursos/laboratorios/vid.jpg", "caption": "Frutos de la vid, fotografía actual."}, "mirto": {"file": "Myrtus communis kz01.jpg", "author": "Kenraiz", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Myrtus_communis_kz01.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Myrtus_communis_kz01.jpg", "local": "recursos/laboratorios/mirto.jpg", "caption": "Flor del mirto, fotografía botánica contemporánea."}, "astrolabio": {"file": "Astrolabe by Muhammad ibn al-Saffar (1020 AD) at Islamic Arts Museum Malaysia (2022) - IMG 01.jpg", "author": "Chainwit.", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Astrolabe_by_Muhammad_ibn_al-Saffar_%281020_AD%29_at_Islamic_Arts_Museum_Malaysia_%282022%29_-_IMG_01.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/0/07/Astrolabe_by_Muhammad_ibn_al-Saffar_%281020_AD%29_at_Islamic_Arts_Museum_Malaysia_%282022%29_-_IMG_01.jpg", "local": "recursos/laboratorios/astrolabio.jpg", "caption": "Astrolabio firmado por Muḥammad ibn al-Ṣaffār, 1020/1021, con intervenciones posteriores. Islamic Arts Museum Malaysia. Comparación posterior a 970."}, "zonar": {"file": "Laguna de Zoñar-General - Marzo 2013.jpg", "author": "Vegapor", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Laguna_de_Zo%C3%B1ar-General_-_Marzo_2013.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/b/be/Laguna_de_Zo%C3%B1ar-General_-_Marzo_2013.jpg", "local": "recursos/laboratorios/zonar.jpg", "caption": "Vista aérea del complejo lagunar de Zóñar y humedales próximos, 2013."}, "carrizo": {"file": "Phragmites australis kz01.jpg", "author": "Kenraiz", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Phragmites_australis_kz01.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/8/80/Phragmites_australis_kz01.jpg", "local": "recursos/laboratorios/carrizo.jpg", "caption": "Carrizal contemporáneo, fotografía de referencia tomada en Polonia; no imagen de Zóñar."}, "malvasia": {"file": "White-headed Duck (Oxyura leucocephala) RWD1.jpg", "author": "DickDaniels", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:White-headed_Duck_%28Oxyura_leucocephala%29_RWD1.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/7/7b/White-headed_Duck_%28Oxyura_leucocephala%29_RWD1.jpg", "local": "recursos/laboratorios/malvasia.jpg", "caption": "Malvasía cabeciblanca, fotografía de referencia de la especie; no registro de 970 ni fotografía local."}, "ciruelo": {"file": "Prunus domestica fruit.jpg", "author": "Franca", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Prunus_domestica_fruit.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Prunus_domestica_fruit.jpg", "local": "recursos/laboratorios/ciruelo.jpg", "caption": "Frutos de ciruelo, identificación botánica moderna."}, "romero": {"file": "Salvia rosmarinus.jpg", "author": "ZumaiaHE9", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Salvia_rosmarinus.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Salvia_rosmarinus.jpg", "local": "recursos/laboratorios/romero.jpg", "caption": "Hojas y flores del romero, fotografía actual."}, "ataifor": {"file": "Ataifor MedAzh.jpg", "author": "Milartino", "url": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Ataifor_MedAzh.jpg", "page": "https://commons.wikimedia.org/wiki/File:Ataifor_MedAzh.jpg", "local": "recursos/artesanos/ataifor.jpg", "license": "CC BY-SA 3.0"}, "malaquita": {"file": "Malachite-67898.jpg", "author": "Rob Lavinsky, iRocks.com", "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Malachite-67898.jpg", "page": "https://commons.wikimedia.org/wiki/File:Malachite-67898.jpg", "local": "recursos/artesanos/malaquita.jpg", "license": "CC BY-SA 3.0"}, "galena": {"file": "Galena-283400.jpg", "author": "Rob Lavinsky, iRocks.com", "url": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Galena-283400.jpg", "page": "https://commons.wikimedia.org/wiki/File:Galena-283400.jpg", "local": "recursos/artesanos/galena.jpg", "license": "CC BY-SA 3.0"}, "pirolusita": {"file": "Pyrolusite-282710.jpg", "author": "Rob Lavinsky, iRocks.com", "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Pyrolusite-282710.jpg", "page": "https://commons.wikimedia.org/wiki/File:Pyrolusite-282710.jpg", "local": "recursos/artesanos/pirolusita.jpg", "license": "CC BY-SA 3.0"}, "casiterita": {"file": "Cassiterite-171984.jpg", "author": "Rob Lavinsky, iRocks.com", "url": "https://upload.wikimedia.org/wikipedia/commons/5/57/Cassiterite-171984.jpg", "page": "https://commons.wikimedia.org/wiki/File:Cassiterite-171984.jpg", "local": "recursos/artesanos/casiterita.jpg", "license": "CC BY-SA 3.0"}, "hematites": {"file": "Hematite-122166.jpg", "author": "Rob Lavinsky, iRocks.com", "url": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Hematite-122166.jpg", "page": "https://commons.wikimedia.org/wiki/File:Hematite-122166.jpg", "local": "recursos/artesanos/hematites.jpg", "license": "CC BY-SA 3.0"}, "cuarzo": {"file": "Quartz-151639.jpg", "author": "Rob Lavinsky, iRocks.com", "url": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Quartz-151639.jpg", "page": "https://commons.wikimedia.org/wiki/File:Quartz-151639.jpg", "local": "recursos/artesanos/cuarzo.jpg", "license": "CC BY-SA 3.0"}};

  function museumPhoto(key, caption){const p=museumPhotos[key];return `<figure class="museum-photo"><img loading="lazy" src="${p.local}" alt="${escape(caption||p.caption||p.file)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><p hidden>Fotografía local no disponible. <a href="${p.page}">Consultar original</a></p><figcaption>${escape(caption||p.caption||p.file)} · <a href="${p.page}">${escape(p.author)} · ${escape(p.license)}</a></figcaption></figure>`;}
  function galleryStudy(parent,title,intro,items){const e=museumPanel(parent,title,intro,'<div class="museum-options"></div><div class="museum-stage" aria-live="polite"></div>');museumChoices(e,items,a=>`<div class="museum-split"><div><h3>${a[1]}</h3><p>${a[2]}</p><div class="museum-proof"><strong>Interpretación y límites</strong><p>${a[3]}</p></div>${a[5]?`<a href="${a[5]}">Consultar referencia →</a>`:''}</div><div>${a[4]}</div></div>`);return e;}
  function agricultureMuseum(parent){
    const calendar='https://filaha.org/calendar_of_cordoba_english_translation_revised.html';
    galleryStudy(parent,'El año agrícola de 961','El Calendario de Córdoba reúne indicaciones estacionales y actividades económicas. Selecciona una evidencia: no es un inventario de cultivos de cada pueblo.',[
      ['Seda','Un trabajo femenino documentado','La entrada de febrero atribuye a mujeres la incubación de huevos de gusano de seda. El desarrollo embrionario depende de las condiciones ambientales. La fibra de seda contiene fibroína y sericina.','No conocemos la extensión local de la sericicultura ni quién realizaba todas sus fases.',art('calendario'),calendar],
      ['Frutales','La floración anuncia otra estación','El calendario registra observaciones sobre plantas y tareas agrícolas. La floración depende de la especie y de condiciones térmicas y fisiológicas.','Una fotografía actual de manzano ilustra la biología, no una variedad identificada en 970.',museumPhoto('manzano'),calendar],
      ['Vid','De la planta a la cosecha','La vid utiliza energía luminosa para sintetizar materia orgánica a partir de dióxido de carbono y agua mediante fotosíntesis; el agua y el clima condicionan su crecimiento.','La presencia de vid en fuentes regionales no permite calcular superficie cultivada en Bulay.',museumPhoto('vid'),calendar],
      ['Suelos','Arcillas que se hinchan y contraen','Las esmectitas de algunos suelos actuales incorporan agua entre sus láminas. El secado puede generar grietas; al humedecerse pueden cerrarse.','Los vertisoles actuales no delimitan parcelas medievales.',art('01_mapa_territorio'),'https://hdl.handle.net/10396/12899']]);
    const year=museumPanel(parent,'Doce meses de trabajo','Recorre una selección de labores y observaciones de la tradición del Calendario de Córdoba de 961. Las entradas son paráfrasis de trabajo, no citas literales de una edición crítica.','<div class="museum-options"></div><div class="museum-stage"></div>');
    museumChoices(year,[["Enero", "Poda de vid", "La poda modifica la arquitectura y el reparto de recursos entre yemas.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Febrero", "Incubación de gusanos de seda por mujeres", "El desarrollo embrionario depende de temperatura y humedad; trabajo femenino explícito en el texto.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Marzo", "Siembra de algodón y berenjena", "La germinación depende de temperatura, agua y oxígeno; la correspondencia entre nombres históricos y especies modernas requiere cautela.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Abril", "Floración del olivo", "La floración depende de la variedad y de la acumulación térmica.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Mayo", "Recolección de trigo temprano", "La maduración del cereal depende del desarrollo y del balance hídrico.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Junio", "Pesaje de grano y recaudación", "El pesaje relaciona masa, intercambio y fiscalidad; no conocemos las tasas locales.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Julio", "Trilla de cebada", "La trilla desprende los granos de las espigas; el aventado ayuda a separarlos de la paja y otros restos.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Agosto", "Siembra de nabos y zanahorias", "La emergencia depende de humedad y temperatura del suelo.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Septiembre", "Labranza en montañas de Córdoba", "La labranza modifica porosidad, agregados e infiltración.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Octubre", "Inicio de recogida de aceituna", "La maduración modifica la composición del fruto; no implica monocultivo.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Noviembre", "Protección vegetal frente a heladas", "Las cubiertas pueden reducir pérdidas radiativas y convectivas.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"], ["Diciembre", "Recogida de lluvia en cisternas", "La captación depende de superficie, precipitación y pérdidas.", "https://filaha.org/calendar_of_cordoba_english_translation_revised%20_arib.html"]],a=>`<div class="museum-split"><div><div class="museum-date">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]}</p><p>Explicación científica moderna. No constituye prueba de una actividad en cada localidad.</p><a href="${a[3]}">Consultar el calendario →</a></div>${art('calendario')}</div>`);
    const e=museumPanel(parent,'Una reserva bajo las raíces','Compara dos suelos hipotéticos, con igual profundidad radicular de 0,6 m. La diferencia entre los contenidos volumétricos de agua a capacidad de campo y punto de marchitez permanente permite estimar la reserva de agua disponible para las plantas.','<div class="museum-options"></div><div class="museum-stage"></div>');museumChoices(e,[['Suelo A',.10],['Suelo B',.20]],a=>`<div class="museum-split"><div><h3>${Math.round(600*a[1])} mm de agua disponible</h3><p>R = 1000 × 0,6 × ${a[1].toFixed(2)}. Cada milímetro equivale a un litro por metro cuadrado.</p><p>No estima cosechas: faltan lluvia, evaporación, salinidad y propiedades reales.</p></div><div class="museum-reservoir"><div style="height:${a[1]*400}%"></div><strong>${Math.round(600*a[1])} L/m²</strong></div></div>`);
  }
  function dailyMuseum(parent){galleryStudy(parent,'Una casa, muchas huellas','Examina objetos y prácticas. La arqueología cordobesa ofrece comparaciones urbanas y palatinas, no una restitución de todas las viviendas rurales.',[
    ['Habitar','Patios y espacios domésticos','Las excavaciones de Cercadilla documentan viviendas de tamaños diversos. Los patios organizan iluminación y circulación. Tapial y adobe son técnicas distintas: compactar tierra en encofrado o moldear piezas.','No conocemos la planta de una casa rural concreta de la Campiña en 970.',museumPhoto('medina','Arquitectura palatina conservada: comparación, no vivienda rural'),'https://doi.org/10.21071/aac.v0i.11255'],
    ['Comer','La mesa y la cerámica','El ataifor es una forma cerámica asociada al servicio de alimentos. Ollas y tinajas permiten investigar cocción y almacenamiento.','La forma de un recipiente no identifica por sí sola el alimento que contuvo.',museumPhoto('ataifor','Ataifor de Madīnat al-Zahrāʾ'),'https://dialnet.unirioja.es/descarga/articulo/3326512.pdf'],
    ['Objetos de lujo','Un recipiente de marfil','El bote califal del Met, ca. 950–975, muestra talla especializada y consumo de objetos de prestigio. Su fabricación exigió materia prima, herramientas y trabajo experto.','Una pieza de lujo no representa la economía de todos los hogares.',art('06_bote_califal'),'https://www.metmuseum.org/art/collection/search/471973'],
    ['Conservar','Secado y salado','Reducir el agua disponible dificulta el crecimiento de numerosos microorganismos. La actividad acuosa es una propiedad distinta del contenido total de agua.','Estos principios explican la conservación, pero no identifican una receta concreta de la Campiña califal.',museumPhoto('vid'),'']]);}
  function peopleMuseum(parent){
    const marin='https://andaluciaenlahistoria.es/revista-ah/ah-70/que-fue-de-lubna', astro='https://cdn.agenciasinc.es/Reportajes/La-increible-historia-de-Fatima-de-Madrid', man='https://www.man.es/man/coleccion/catalogo-cronologico/edad-media/bote-subh.html', med='https://www.ncbi.nlm.nih.gov/books/NBK621357/', jul='https://historia-hispanica.rah.es/biografias/22384-ibn-yulyul', surgery='https://islamicart.museumwnf.org/database_item.php?id=object%3BISL%3Bma%3BMus01_F%3B16%3Bes', cal='https://hispaniasacra.revistas.csic.es/index.php/hispaniasacra/article/download/1096/1159?inline=1';
    const rows=[
      ['Lubna','Escritura y aritmética','Corte de al-Ḥakam II · 961–976','La copia y redacción de manuscritos permitían conservar y transmitir conocimientos. Lubna dominaba la caligrafía, la poesía y el cálculo; trabajó como escriba del califa. En una administración que dependía de documentos manuscritos, estas competencias tenían un valor profesional extraordinario.','Ibn Baškuwāl conserva la noticia biográfica. No se conoce un manuscrito firmado por ella ni un tratado matemático suyo. Su condición servil no invalida su competencia intelectual.','medina',marin,'Leer el estudio de Manuela Marín'],
      ['Astrónoma anónima','Astronomía práctica','Corte cordobesa · siglo X','Una mujer esclavizada de al-Ḥakam II recibió formación astronómica especializada. El testimonio permite reconocer a una mujer que adquirió conocimientos técnicos en un ámbito habitualmente asociado a varones. Un astrolabio relaciona las posiciones celestes con coordenadas y observaciones angulares.','No conocemos su nombre, ni se conserva un instrumento suyo. El astrolabio ilustrado pertenece a una generación posterior.','astrolabio',astro,'Consultar el testimonio y su análisis'],
      ['Ṣubḥ','Poder dinástico y patronazgo','Córdoba · 964 y después de 976','El Bote de Zamora, encargado por al-Ḥakam II para la madre de su hijo ʿAbd al-Raḥmān, demuestra la posición de Ṣubḥ en el entorno dinástico. Más tarde, tras la muerte del califa, su influencia estuvo ligada a la sucesión de Hišām II. Su historia conecta maternidad, esclavitud, prestigio y ejercicio del poder.','El bote de 964 es una evidencia material directa. No atribuye a Ṣubḥ la fabricación del objeto; su papel político posterior no debe anticiparse a 970.','medina',man,'Examinar el auténtico Bote de Zamora en el MAN'],
      ['Muzna','Escritura profesional','Corte de ʿAbd al-Raḥmān III · anterior a 970','Fue escriba del primer califa de Córdoba. Su trayectoria muestra que la presencia de mujeres en la escritura cortesana no comenzó con Lubna. Los testimonios biográficos documentan la presencia de escribas mujeres en dos reinados sucesivos, sin que ello demuestre una relación de enseñanza entre ellas.','Manuela Marín recoge la comparación medieval entre ambas escribas. No se han identificado documentos autógrafos atribuidos a Muzna.','medina',marin,'Consultar el estudio de las escribas'],
      ['Al-Ḥakam II','Arquitectura y cultura escrita','Córdoba · 961–976','Promovió la ampliación de la mezquita aljama cordobesa y el cultivo de los saberes escritos. La arquitectura califal muestra la capacidad de movilizar especialistas, materiales y recursos. Su aportación es el patronazgo y el gobierno, no la autoría individual de los trabajos de los artesanos.','La ampliación pertenece a su reinado. La fotografía muestra el mihrab y la maqsura de la ampliación califal, en su estado conservado.','medina','https://whc.unesco.org/en/list/313/','Consultar el centro histórico de Córdoba'],
      ['Ḥasdāy ibn Šaprūṭ','Medicina y traducción','Corte cordobesa · mediados del siglo X','Participó en la identificación de sustancias del Dioscórides griego junto con el monje Nicolás y otros médicos. Resolver nombres de plantas y productos exigía comparar lenguas, descripciones y materiales. La colaboración entre especialistas de distintas tradiciones es una aportación concreta al conocimiento farmacológico.','Ibn Juljul relata la investigación, conservada por Ibn Abī Uṣaybiʿa. No fue una traducción individual de todo el tratado.','dioscorides',med,'Leer la fuente histórica traducida'],
      ['ʿArīb ibn Saʿd y el entorno de Recemundo','Calendario y observación natural','Córdoba · tradición del calendario de 961','El Calendario de Córdoba reúne indicaciones astronómicas, estacionales, agrícolas y litúrgicas. Su interés para la Campiña reside en la organización temporal del trabajo y la observación de los ciclos naturales. La atribución tradicional identifica a ʿArīb como médico y cronista y a Recemundo con la tradición cristiana.','La autoría y las fases de composición son objeto de investigación; no se atribuye cada entrada a un autor concreto.','vid',cal,'Consultar el estudio crítico del calendario'],
      ['Ibn Juljul','Farmacología y crítica de textos','Córdoba · nacido en 943; obra de 982','Estudió los nombres de las sustancias medicinales de Dioscórides y escribió sobre otras que no figuraban en ese tratado. Su trabajo muestra cómo el conocimiento antiguo fue revisado y ampliado mediante la experiencia y la comparación.','Su explicación de los medicamentos simples es posterior a 970. Las propiedades medicinales históricas no equivalen a eficacia clínica comprobada.','dioscorides',jul,'Consultar su biografía académica'],
      ['Abulcasis','Medicina y cirugía','Tradición califal cordobesa · obra hacia 1000','El Al-Taṣrīf, enciclopedia médica en treinta tratados, incluye una sección de cirugía que relaciona descripción de procedimientos e imágenes de instrumental. La representación de los instrumentos permite transmitir información técnica que una descripción verbal no siempre conserva.','La obra se redactó hacia el año 1000, unas décadas después de nuestro horizonte. Permite conocer la continuidad de la medicina cordobesa.','',surgery,'Examinar un manuscrito conservado del Al-Taṣrīf']
    ];
    const visualRecords = {"lubna": {"file": "Folio_with_Kufic_Script,_10th_century.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Folio_with_Kufic_Script%2C_10th_century.jpg", "page": "https://commons.wikimedia.org/wiki/File:Folio_with_Kufic_Script%2C_10th_century.jpg", "local": "recursos/sala7/lubna.jpg", "caption": "Folio en escritura cúfica, siglo X. Ejemplo comparativo de cultura escrita; no autógrafo de Lubna."}, "subh": {"file": "Bote_de_Zamora_(M.A.N._Madrid)_01.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/3/38/Bote_de_Zamora_%28M.A.N._Madrid%29_01.jpg", "page": "https://commons.wikimedia.org/wiki/File:Bote_de_Zamora_%28M.A.N._Madrid%29_01.jpg", "local": "recursos/sala7/subh.jpg", "caption": "Bote de Zamora, Córdoba, 964. Museo Arqueológico Nacional. Fotografía: Zaqarbal, CC BY-SA 3.0."}, "hakam": {"file": "Mihrab_de_la_mezquita_de_Córdoba_(17060237467).jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Mihrab_de_la_mezquita_de_C%C3%B3rdoba_%2817060237467%29.jpg", "page": "https://commons.wikimedia.org/wiki/File:Mihrab_de_la_mezquita_de_C%C3%B3rdoba_%2817060237467%29.jpg", "local": "recursos/sala7/hakam.jpg", "caption": "Mihrab y arcos de la maqsura de la ampliación de al-Ḥakam II. Fotografía: Ángel M. Felicísimo, CC BY-SA 2.0. Imagen reducida y recomprimida para la web."}, "juljul": {"file": "Abdallah_ibn_al-Fadl_-_Three_physicians_preparing_medicine,_from_an_Arabic_translation_of_the_Mate_-_1977.91.b_-_Cleveland_Museum_of_Art.jpg", "url": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Abdallah_ibn_al-Fadl_-_Three_physicians_preparing_medicine%2C_from_an_Arabic_translation_of_the_Mate_-_1977.91.b_-_Cleveland_Museum_of_Art.jpg", "page": "https://commons.wikimedia.org/wiki/File:Abdallah_ibn_al-Fadl_-_Three_physicians_preparing_medicine%2C_from_an_Arabic_translation_of_the_Mate_-_1977.91.b_-_Cleveland_Museum_of_Art.jpg", "local": "recursos/sala7/juljul.jpg", "caption": "Preparación de medicamentos, copia árabe de Dioscórides de 1224. Abdallah ibn al-Fadl. Cleveland Museum of Art, John L. Severance Fund, 1977.91.b, CC0. Imagen reducida y recomprimida para la web. Comparación posterior, no obra de Ibn Juljul."}, "zahrawi": {"file": "Zahrawi1.png", "url": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Zahrawi1.png", "page": "https://commons.wikimedia.org/wiki/File:Zahrawi1.png", "local": "recursos/sala7/zahrawi.png", "caption": "Instrumental de Al-Taṣrīf, copia del siglo XV de un manuscrito del XI; reproducción de dominio público. No dibujo autógrafo."}};
    const visuals=['lubna','astro','subh','muzna','hakam','hasday','calendar','juljul','zahrawi'];
    function personVisual(key){
      if(key==='astro')return museumPhoto('astrolabio');
      if(key==='hasday')return museumPhoto('dioscorides');
      if(key==='calendar')return `<figure class="museum-photo"><img src="recursos/calendario.svg" alt="Calendario agrícola de 961: síntesis didáctica"><figcaption>Calendario de Córdoba · síntesis del dossier del proyecto, no manuscrito original.</figcaption></figure>`;
      if(key==='muzna')return `<figure class="museum-photo"><img src="recursos/sala7/muzna.svg" alt="Esquema de soporte, tinta y cálamo"><figcaption>Esquema didáctico propio: herramientas de escritura. No representa objetos personales de Muzna ni un documento suyo.</figcaption></figure>`;
      const v=visualRecords[key];return `<figure class="museum-photo"><img loading="lazy" src="${v.local}" alt="${escape(v.caption)}" onerror="if(!this.dataset.remote){this.dataset.remote='1';this.src='${v.url}'}else{this.hidden=true;this.nextElementSibling.hidden=false}"><p hidden class="c970-missing">Imagen no disponible sin conexión. <a href="${v.page}">Consultar la pieza original</a>.</p><figcaption>${escape(v.caption)} ${key==='hakam'?'<a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a> · ':''}<a href="${v.page}" target="_blank" rel="noopener">Ficha, autoría y licencia ↗</a></figcaption></figure>`;
    }
    const host=document.createElement('section');host.className='feature c970-people';parent.append(host);
    host.innerHTML=`<header class="c970-intro"><div><p class="eyebrow">QURṬUBA · PERSONAS Y OBRAS</p><h2>Las mentes del Califato</h2><p>En la Córdoba del siglo X, el conocimiento dependía de quienes escribían, observaban, traducían y construían. Recorre sus aportaciones y las evidencias que han llegado hasta nosotros.</p></div><img src="recursos/laboratorios/medina.jpg" alt="Restos actuales de Madīnat al-Zahrāʾ" onerror="this.hidden=true"></header><div class="c970-time"><h2>El tiempo de las obras</h2><p>Desplaza horizontalmente la cronología y abre la aportación correspondiente. Las fechas son de acontecimientos, no de nacimiento o muerte.</p><div class="c970-events">${[[949,'Dioscórides en Córdoba (ca. 948–949)',5],[961,'Comienzo del reinado',4],[964,'Bote de Zamora',2],[970,'Nuestro horizonte',null],[976,'Sucesión califal',2],[982,'Farmacología de Ibn Juljul',7],[1000,'Al-Taṣrīf (ca.)',8]].map(([y,t,i])=>`<div class="${y===970?'c970-now':''}"><strong>${y}</strong>${i===null?`<span>${t}</span>`:`<button type="button" data-person="${i}">${t}</button>`}</div>`).join('')}</div></div><h2>La galería de aportaciones</h2><p>Las imágenes son objetos, documentos o contextos patrimoniales; no retratos identificados de estas personas.</p><div class="c970-gallery">${rows.map((r,i)=>`<article id="c970-person-${i}" class="${[2,4,8].includes(i)?'c970-major':''}"><header><p class="eyebrow">${r[1]}</p><h3>${r[0]}</h3><p>${r[2]}</p></header>${personVisual(visuals[i])}<div class="c970-text"><h4>Su aportación</h4><p>${r[3]}</p><h4>Qué sabemos por las fuentes</h4><p>${r[4]}</p><a href="${r[6]}" target="_blank" rel="noopener">${r[7]} ↗</a></div></article>`).join('')}</div><section class="c970-contrast"><p class="eyebrow">UNA SOCIEDAD DESIGUAL</p><h2>El talento no garantizaba la libertad</h2><div><article><h3>Lubna y al-Ḥakam II</h3><p>Compartían el entorno de la cultura escrita, pero no la misma capacidad de decidir sobre su propia vida. El califa movilizaba recursos y ejercía autoridad; la escriba aportaba conocimientos dentro de una relación de dependencia servil.</p></article><article><h3>Ṣubḥ y la astrónoma anónima</h3><p>Ambas ilustran posibilidades de acceso a posiciones excepcionales dentro de la corte. La maternidad dinástica y la competencia científica no eran caminos equivalentes hacia la autonomía. Tampoco el prestigio equivale a igualdad jurídica.</p></article><article><h3>Fuera de palacio</h3><p>Las mujeres libres podían poseer bienes y heredar bajo las normas aplicables, pero el acceso a la enseñanza y al poder era desigual. La esclavitud afectaba también a hombres. No podemos generalizar la experiencia de la élite a todas las familias de la Campiña.</p></article></div><blockquote>¿Por qué conocemos el nombre de quien encargó una obra y tantas veces ignoramos el de quien la fabricó o transmitió?</blockquote><p>Relaciona esta pregunta con las biografías y con los trabajos anónimos de agricultores, artesanos, copistas y comerciantes. Debate abierto, sin respuestas predeterminadas.</p></section><nav class="c970-next"><a href="#ciencia/cielo">Explorar la astronomía</a><a href="#ciencia/botica">Explorar las sustancias medicinales</a><a href="#sala/5">Leer el calendario agrícola</a></nav>`;
    host.querySelectorAll('[data-person]').forEach(btn=>btn.onclick=()=>{const target=host.querySelector('#c970-person-'+btn.dataset.person);target.scrollIntoView({block:'start',behavior:'smooth'});target.tabIndex=-1;target.focus({preventScroll:true});});
    host.querySelectorAll('.museum-photo img').forEach(img=>{img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Ampliar: '+img.alt);const open=()=>{const dlg=document.getElementById('object-viewer');const fig=img.closest('figure').cloneNode(true);dlg.querySelector('div').replaceChildren(fig);dlg.showModal();};img.onclick=open;img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}};});
  }
  function technologyMuseum(parent){galleryStudy(parent,'El ingenio detrás de los objetos','Examina los procesos y sus testimonios materiales antes de experimentar en los laboratorios.',[
    ['Agua','El agua como recurso y espectáculo','Una conducción romana fue reutilizada para abastecer Madīnat al-Zahrāʾ. Los cervatillos de bronce califales funcionaban como surtidores.','No conocemos el emplazamiento exacto del surtidor.',museumPhoto('ciervo'),'https://www.museosdeandalucia.es/web/conjuntoarqueologicomadinatalzahra'],
    ['Cerámica','Controlar el fuego y el color','El vidriado forma una capa vítrea; compuestos de cobre y manganeso pueden producir colores distintos según composición y cocción. El SnO₂ puede opacificar el vidrio.','La composición varía entre piezas y no identifica automáticamente el mineral de procedencia.',museumPhoto('ataifor'),'#ciencia/artesanos'],
    ['Cal','De la piedra caliza al mortero','La caliza se calcina y libera CO₂; el CaO se hidrata y la cal hidratada carbonata al reaccionar con CO₂.','El esquema ideal no reproduce todos los componentes de un mortero antiguo.',art('ciclo_cal'),'#ciencia/artesanos/cal']]);}
  function knowledgeMuseum(parent){galleryStudy(parent,'El conocimiento viaja','Compara diferentes formas de investigar y transmitir conocimientos, distinguiendo instrumentos y documentos contemporáneos de ejemplos posteriores.',[
    ['Traducir','Identificar una sustancia','El códice griego de Dioscórides llegó a Córdoba hacia 948–949. Nicolás y médicos cordobeses contribuyeron a aclarar nombres de sustancias.','La copia ilustrada de la fotografía es posterior; el códice cordobés no se conserva.',museumPhoto('dioscorides'),'https://biblioteca.ucm.es/ghi/los-dioscorides'],
    ['Medir','El cielo como sistema de coordenadas','El astrolabio planisférico utiliza proyección estereográfica y observaciones angulares para resolver problemas astronómicos.','El ejemplar ilustrado es posterior a 970; no acredita posesión en un pueblo de la Campiña.',museumPhoto('astrolabio'),'#ciencia/cielo'],
    ['Observar','Una sombra mide el tiempo','Para un gnomon vertical, la longitud de sombra al mediodía depende de la altura solar. Cambia con la estación y latitud.','La gráfica es un modelo moderno, no observaciones medievales.',art('09_sombra_solar'),'#ciencia/cielo']]);}
  function environmentMuseum(parent){galleryStudy(parent,'Un paisaje que conserva su historia','Selecciona el tipo de evidencia para reconstruir cambios ambientales sin confundir el pasado y el presente.',[
    ['Paisaje actual','Una laguna endorreica','Zóñar recibe aportes superficiales y subterráneos. La evaporación y la geología condicionan su química.','La fotografía muestra la laguna en época contemporánea.',museumPhoto('zonar'),'https://doi.org/10.1016/j.yqres.2008.10.004'],
    ['Tiempo histórico','Un intervalo, no un año exacto','Los sedimentos sitúan 970 en un intervalo medieval de aridez relativa. La unidad 4 abarca aproximadamente 600–1200 d. C.','No podemos reconocer una capa que corresponda exclusivamente al año 970.',art('10_intervalo_zonar'),'https://doi.org/10.1177/0959683608093533'],
    ['Biodiversidad','Un ecosistema actual','La malvasía cabeciblanca es una especie asociada a humedales. Su biología permite comprender relaciones entre hábitat y conservación.','Una especie actual no prueba su presencia en 970.',museumPhoto('malvasia'),'#ciencia/zonar']]);const e=museumPanel(parent,'Explora el testigo sedimentario','Selecciona una unidad para comparar litología, cronología y ambiente interpretado.','<div id="zonar-room"></div>');}
  function roadsMuseum(parent){galleryStudy(parent,'Caminos y cronologías','Los testimonios de distintas épocas permiten estudiar las comunicaciones entre Córdoba y otros territorios. Compara sus cronologías y su relación con el relieve.',[
    ['Siglo X','Córdoba–Écija–Sevilla','La síntesis del IECA representa la continuidad general de la Vía Augusta.','No fija cada paso, vado o tramo conservado en 970.',art('11_viario_IECA'),'https://www.juntadeandalucia.es/institutodeestadisticaycartografia/atlasterritorio/at/pdf/52_elviariomedieval.pdf'],
    ['Siglo XII','Una red posterior','Los itinerarios de al-Idrīsī aportan conexiones para otra época.','No deben retroproyectarse automáticamente dos siglos.',art('11_viario_IECA'),'#atlas'],
    ['Relieve','Comparar cortes reales','Los perfiles rectos muestran desniveles y pendientes entre referencias espaciales.','No equivalen al camino histórico ni a su ascenso acumulado real.',art('04_perfiles_mdt'),'#atlas']]);const e=museumPanel(parent,'¿Qué trayecto elegirías?','Dos rutas hipotéticas con extremos a igual altura; selecciona una y compara distancia y ascenso.','<div class="museum-options"></div><div class="museum-stage"></div>');museumChoices(e,[['Ruta A',8,400],['Ruta B',10,100]],a=>`<div class="museum-split"><div><h3>${a[1]} km horizontales · ${a[2]} m de ascenso</h3><p>Para una masa total de 80 kg, el incremento de energía potencial gravitatoria durante el ascenso es ${(80*9.81*a[2]/1000).toFixed(2)} kJ. No es la energía total que consume el cuerpo al caminar.</p><p>¿Qué cambiaría si hubiera un vado impracticable o faltara agua?</p></div><svg viewBox="0 0 500 220" role="img" aria-label="Perfil hipotético triangular"><path d="M30 190 L250 ${190-a[2]*.4} L470 190" fill="none" stroke="#b58a43" stroke-width="6"/><path d="M30 190H470" stroke="#53635b" stroke-dasharray="5 5"/><text x="240" y="20" text-anchor="middle" fill="#253b35" font-size="18">${a[2]} m</text></svg></div>`);}
  function archaeologyMuseum(parent){galleryStudy(parent,'La fortaleza no pertenece a un solo siglo','Bulay tiene una historia material prolongada. La cronología de cada estructura se estudia por separado.',[
    ['Noticias','La fortaleza documentada','Las noticias del siglo IX y de 930 acreditan un contexto anterior al horizonte de 970.','No prueban la planta exacta de ese año.',art('02_coras_IECA'),'https://helvia.uco.es/handle/10396/28433'],
    ['Materiales','Analizar antes de atribuir','La difracción de rayos X identifica fases cristalinas; la fluorescencia de rayos X aporta información elemental.','Son técnicas actuales; no se afirma aquí que se aplicaran a cada muro de Bulay.',museumPhoto('ataifor'),'#ciencia/artesanos']]);const e=museumPanel(parent,'Lee una excavación','Sección ficticia para comprender la anterioridad estratigráfica. Selecciona cada elemento.','<div class="museum-options"></div><div class="museum-stage"></div>');museumChoices(e,[['Muro','El muro es anterior al corte que lo atraviesa.'],['Corte','La zanja corta el muro y por tanto es posterior a él.'],['Relleno','El relleno es posterior a la apertura del corte. Una moneda identificada y asociada con seguridad al relleno puede indicar la fecha a partir de la cual pudo depositarse.']],(a,i)=>`<div class="museum-split"><svg viewBox="0 0 500 260" role="img" aria-label="Sección arqueológica ficticia"><rect width="500" height="260" fill="#d9c49b"/><path d="M20 110H480V220H20Z" fill="#857060" stroke="${i===0?'#ffe75a':'#554638'}" stroke-width="${i===0?7:2}"/><path d="M190 55L220 230H320L350 55Z" fill="#ba9865" stroke="${i===1?'#fff16c':'#59472d'}" stroke-width="${i===1?7:2}"/><path d="M205 100L227 222H313L335 100Z" fill="${i===2?'#edcb79':'#9c7d54'}"/><text x="28" y="155" fill="white">Muro</text><text x="240" y="155">Relleno</text></svg><div><h3>${a[0]}</h3><p>${a[1]}</p></div></div>`);}
  function sourcesMuseum(parent){galleryStudy(parent,'Tres pruebas, tres escalas','Elige la fuente y compara la afirmación que permite sostener con aquello que sigue abierto.',[
    ['Mapa','Una síntesis historiográfica','El IECA organiza conocimientos sobre coras y distritos en el siglo X.','No describe fronteras exactas de 970.',art('02_coras_IECA'),'#archivo/fuente-1'],
    ['Objeto','Una pieza califal','El bote de marfil se fecha aproximadamente entre 950 y 975 y permite estudiar cultura material de prestigio.','No prueba que todos los hogares utilizaran objetos semejantes.',art('06_bote_califal'),'https://www.metmuseum.org/art/collection/search/471973'],
    ['Sedimento','Un archivo físico y químico','La secuencia de Zóñar registra intervalos ambientales reconstruidos mediante múltiples indicadores.','Permite estudiar tendencias del clima, no el tiempo que hizo cada año.',art('10_intervalo_zonar'),'https://doi.org/10.1007/s10933-009-9373-0']]);}

  const publicNarratives = [["Un paisaje que condiciona la vida", "La Campiña ocupa parte de la depresión del Guadalquivir, entre Sierra Morena y las Béticas. Los materiales sedimentarios, la erosión y la acción del agua han configurado lomas, vegas y vaguadas. Las alturas permiten comparar el dominio visual y las dificultades del desplazamiento, aunque no demuestran por sí mismas el uso defensivo de un lugar.", "Los suelos también condicionan el trabajo agrícola. Algunas arcillas expansivas se hinchan al humedecerse y se contraen al secarse; las albarizas contienen abundantes carbonatos. El mapa geológico actual explica estos procesos, pero no identifica las parcelas ni los cultivos de 970. Las lagunas endorreicas, como Zóñar, ayudan a comprender la circulación superficial y subterránea del agua."], ["Gobernar desde Córdoba", "En 970, al-Ḥakam II gobernaba el Califato de Córdoba. El territorio se articulaba mediante ciudades, fortalezas, distritos y asentamientos rurales, vinculados a funciones de gobierno, defensa y recaudación. Una cora era una circunscripción territorial, no una provincia moderna.", "Las noticias sobre Bulay en 930 y la recepción de 974 permiten estudiar cambios administrativos. La separación de Bulay y sus dependencias respecto a Qabra está recogida en la bibliografía histórica; no conocemos la delimitación de aquella jurisdicción en 970. Por ello, los mapas muestran referencias y ámbitos generales, no fronteras catastrales."], ["De los nombres a los lugares", "Los nombres Bulay, Qabra, Bayyāna, Lukk y al-Lusana conectan la historia de la Campiña con la documentación de época omeya. Los topónimos conservan huellas lingüísticas, mientras que las excavaciones aportan información sobre ocupación, construcción y cultura material.", "La identificación de un nombre medieval con un núcleo actual puede ser segura, probable o discutida. En las fichas del mapa se explica cada caso. Una referencia espacial no representa el perímetro de la población medieval. La investigación disponible no ofrece cifras fiables de habitantes para cada localidad en 970."], ["La ciudad y quienes la abastecían", "La corte cordobesa concentraba autoridad, recursos y especialistas. Madīnat al-Zahrāʾ, fundada por ʿAbd al-Raḥmān III, materializa esta capacidad de organización: edificios, talleres, conducciones y espacios de representación política. Su funcionamiento dependía de muchas personas, no solo del soberano.", "La agricultura y la ganadería proporcionaban alimentos; los artesanos transformaban materias primas y los comerciantes facilitaban intercambios. Las diferencias de riqueza, condición jurídica y acceso al poder estructuraban la sociedad. Las monedas permiten estudiar emisiones y autoridades, pero una pieza aislada no demuestra precios, salarios ni circulación en una localidad concreta."], ["Observar las estaciones", "El Calendario de Córdoba, asociado al año 961, combina observaciones astronómicas, actividades agrícolas y referencias religiosas. Su tradición textual permite acercarnos a los ritmos de trabajo y al conocimiento de la naturaleza en el entorno cordobés. La autoría y composición de sus textos son objeto de investigación.", "Las labores de siembra, poda, cosecha y conservación requieren conocer los ciclos biológicos y las condiciones ambientales. La mención del trabajo femenino con huevos de gusano de seda permite reconocer actividades que suelen quedar fuera de las narraciones políticas. Las indicaciones del calendario no son estadísticas de producción de cada pueblo."], ["Habitar, cocinar y almacenar", "Las excavaciones de Córdoba muestran viviendas de dimensiones y distribuciones diversas. Los patios podían organizar la circulación y la iluminación. La tierra, la madera, la piedra y la cal intervenían en distintas técnicas constructivas; el tapial se compacta dentro de un encofrado, mientras que el adobe se fabrica en bloques moldeados.", "Las ollas, tinajas y ataifores informan sobre preparación, almacenamiento y servicio de alimentos. El secado y el salado reducen la disponibilidad de agua para muchos microorganismos. Los objetos de lujo, como el marfil tallado, muestran técnicas especializadas y consumo de prestigio, no las condiciones materiales de todos los hogares."], ["Conocimiento y libertad", "En Córdoba, la actividad de escribas, médicos, traductores, astrónomos y artesanos hizo posible la producción y transmisión de saberes. Lubna y Muzna muestran la presencia femenina en la escritura cortesana; Ṣubḥ permite estudiar la influencia dinástica y sus condicionantes. La formación de una astrónoma esclavizada revela que la competencia científica no garantizaba libertad personal.", "Las aportaciones de al-Ḥakam II, Ḥasdāy ibn Šaprūṭ, Ibn Juljul y Abulcasis deben situarse en su contexto y cronología. Las obras posteriores a 970 ilustran la continuidad de aquella tradición. El reconocimiento de mujeres y hombres exige examinar tanto sus contribuciones como las desigualdades que condicionaban sus oportunidades, sin atribuirles obras no documentadas."], ["Transformar la materia y conducir el agua", "La reutilización de conducciones romanas para Madīnat al-Zahrāʾ y los surtidores de bronce califales ilustran conocimientos de hidráulica. Una conducción por gravedad necesita un desnivel favorable; elevar agua requiere aportar energía. Los mecanismos y sus rendimientos dependen de la instalación concreta.", "En los talleres cerámicos, la cocción y la composición de los vidriados modificaban sus propiedades. Los compuestos de cobre y manganeso pueden producir distintos colores; el óxido de estaño puede aportar opacidad. La cal se obtiene por calcinación de carbonatos, se hidrata y puede endurecer por carbonatación. Los análisis modernos permiten estudiar estas transformaciones sin atribuir una receta única a todos los artesanos."], ["La circulación de los saberes", "La llegada a Córdoba de un códice griego de Dioscórides hacia 948–949 impulsó el trabajo de identificación de sustancias medicinales. Traducir exigía comparar nombres, descripciones y materiales. La colaboración entre personas de distintas tradiciones lingüísticas y religiosas muestra la complejidad de esta transmisión.", "La astronomía relacionaba observación, geometría y medida del tiempo. Un astrolabio planisférico representa la esfera celeste mediante proyección estereográfica; la sombra de un gnomon permite estudiar la altura solar. Los instrumentos conservados de fechas posteriores ilustran esos principios, pero no prueban su posesión en cada pueblo en 970."], ["La historia escrita en los sedimentos", "Zóñar conserva un registro de materiales depositados en el fondo de la laguna. El estudio de minerales, elementos químicos y restos biológicos permite reconstruir cambios ambientales. Las edades de los sedimentos se estiman mediante modelos cronológicos y presentan incertidumbre.", "El horizonte de 970 se sitúa en un intervalo medieval interpretado como relativamente árido en los estudios citados. No conocemos el nivel exacto de la laguna ni la meteorología de aquel año. La evaporación puede concentrar solutos y, cuando se alcanza la sobresaturación correspondiente, favorecer la precipitación mineral. La fauna y la vegetación actuales son referencias ecológicas contemporáneas."], ["Viajar por un territorio de lomas y valles", "Los caminos permitían circular mercancías, personas y noticias. La documentación y la síntesis del IECA señalan la continuidad general de corredores como Córdoba–Écija–Sevilla. Otras conexiones regionales aparecen en noticias emirales, hipótesis historiográficas y descripciones posteriores de al-Idrīsī.", "El atlas distingue los trazados atribuidos al siglo X de los itinerarios del XII. Las líneas son aproximaciones cartográficas, no restos arqueológicos identificados en toda su longitud. Los perfiles del terreno actual ayudan a estudiar pendientes y desniveles; la distancia, los vados, el agua disponible y el estado del camino también condicionaban el desplazamiento."], ["Leer las capas del pasado", "La fortaleza de Bulay aparece en fuentes anteriores a 970, pero los restos conservados corresponden a diversas fases constructivas. Las reformas bajomedievales no deben confundirse con la fortificación califal. Las excavaciones y la documentación histórica permiten reconstruir esa sucesión.", "La estratigrafía estudia relaciones de anterioridad y posterioridad. Un relleno es posterior al corte que ocupa; una moneda asociada puede establecer una fecha antes de la cual no pudo depositarse ese relleno. La difracción de rayos X identifica fases cristalinas y la fluorescencia de rayos X aporta información elemental. Son técnicas contemporáneas, no resultados analíticos acreditados para todos los muros de Bulay."], ["Cómo se construye el conocimiento histórico", "Una crónica, una moneda, una pieza de cerámica y un registro sedimentario contienen información de naturaleza distinta. Una crónica transmite una perspectiva sobre acontecimientos; una moneda puede aportar una fecha, una autoridad y una ceca; un sedimento permite investigar procesos ambientales.", "El valor de una evidencia depende de su procedencia, datación, contexto y relación con la pregunta planteada. Una síntesis cartográfica moderna no es un mapa dibujado en 970. Comparar testimonios independientes permite formular interpretaciones más sólidas y reconocer qué cuestiones permanecen abiertas."]];
  const visitorStories = [["La tierra que explica nuestra historia", "¿Por qué hay pueblos en lo alto de un cerro y otros junto a una vega?", "Cuando recorres la Campiña entre Santaella, Aguilar y Montilla, el paisaje cambia continuamente. Las lomas, los valles y las tierras bajas son el resultado de millones de años de sedimentación y erosión. Mucho antes de que existiera el Califato, el agua había modelado el terreno sobre el que sus habitantes construirían viviendas, cultivarían y viajarían.", "La diferencia de altitud entre la referencia de Santaella (245 m) y el cerro del Macho (682 m) es de 437 metros. Una posición elevada permite observar una extensión mayor de terreno en determinadas condiciones, pero también obliga a transportar agua y materiales cuesta arriba. El lugar más alto no siempre es el más conveniente para vivir.", "Explora el relieve y los cursos de agua. Busca las zonas bajas y los cerros próximos a los asentamientos. El mapa representa la topografía actual: nos ayuda a entender las condiciones físicas del territorio medieval, aunque no reproduce sus parcelas ni sus caminos exactos."], ["Un territorio gobernado desde Córdoba", "¿Tenían nuestros pueblos los mismos límites hace más de mil años?", "En 970, Córdoba era la capital del Califato de al-Ḥakam II. Desde ella se ejercía el gobierno sobre un territorio organizado mediante circunscripciones, ciudades, fortalezas y asentamientos rurales. Una cora (kūra) era una división territorial; un iqlīm era un distrito cuyo significado podía variar según la fuente. No eran equivalentes a nuestras provincias y municipios.", "La historia de Aguilar ofrece una pista fascinante. En 930 se documenta una reorganización que separó Bulay y sus dependencias de Qabra, la actual Cabra. Cuarenta y cuatro años después, una recepción califal menciona Poley, Baena y la cora de Cabra. Entre ambas noticias está el año 970 que investigamos.", "Compara las dos noticias y los mapas. Nos permiten conocer relaciones de poder y cambios administrativos, pero no dibujar una frontera exacta entre dos pueblos. Esa diferencia entre conocer una relación y conocer su extensión es esencial para interpretar la cartografía histórica."], ["Los nombres que sobrevivieron al tiempo", "¿Existía tu pueblo en el año 970?", "Bulay, Qabra, Bayyāna, Lukk y al-Lusana son nombres históricos relacionados con Aguilar, Cabra, Baena, Luque y Lucena. Algunos aparecen en noticias escritas; otros lugares de la Campiña se conocen gracias a restos arqueológicos. Descubrir un nombre antiguo es abrir una puerta a la historia, no encontrar automáticamente una población idéntica a la actual.", "Piensa en una fortaleza: puede construirse, abandonarse y reformarse varias veces. Los muros que hoy vemos en Aguilar conservan huellas de distintas épocas. Las noticias del siglo IX y de 930 acreditan un pasado anterior a 970, pero las construcciones posteriores no permiten imaginar sin más su aspecto califal.", "Selecciona los enclaves del mapa y compara sus historias. Algunos nombres cuentan con identificación histórica más sólida que otros. En cada ficha encontrarás qué se conoce y qué preguntas siguen abiertas, especialmente sobre la extensión y el número de habitantes."], ["Las personas que sostenían el Califato", "¿Quién hacía posible la vida en una ciudad palatina?", "Al recorrer Madīnat al-Zahrāʾ resulta fácil fijarse en sus arcos y edificios. Pero una ciudad de esa importancia necesitaba diariamente alimentos, agua, combustible, materiales y trabajo. Detrás de la arquitectura estaban quienes cultivaban, transportaban, construían, cocinaban, escribían y organizaban los recursos.", "La investigación de las residencias palatinas distingue espacios relacionados con el soberano, los altos cargos, los supervisores y el personal de servicio. No todas las personas disfrutaban de las mismas condiciones de vida: riqueza, sexo, religión y libertad jurídica influían en sus oportunidades. La existencia de una sociedad diversa no implicaba igualdad de derechos.", "Observa la ficha del dinar de oro acuñado en Madīnat al-Zahrāʾ en 359 de la Hégira (969–970). Es un objeto contemporáneo de nuestro horizonte: su inscripción permite estudiar la autoridad que lo emitió y la fecha. Una moneda también invita a preguntarse por el trabajo y los intercambios que sostenían aquella economía, aunque no nos revela por sí sola el salario de un trabajador."], ["El campo tenía su propio reloj", "¿Cómo sabían cuándo sembrar, podar o recoger los frutos?", "Sin previsiones meteorológicas modernas, los cambios del cielo y de la naturaleza ofrecían información indispensable para organizar el trabajo. El Calendario de Córdoba, asociado al año 961, reúne observaciones astronómicas, agrícolas y religiosas. Es una ventana excepcional a los saberes que circulaban en el entorno cordobés.", "Entre sus indicaciones de febrero aparece una actividad femenina: la incubación de huevos de gusano de seda. No era simplemente esperar. El desarrollo de los seres vivos depende de las condiciones ambientales. La seda producida por las larvas contiene fibroína, una proteína que forma fibras resistentes. Hoy podemos explicar químicamente ese material; las trabajadoras aprendían a reconocer y controlar el proceso mediante la experiencia.", "Recorre los meses y observa cómo se relacionan los ciclos de las plantas, los animales y las tareas humanas. Examina también cómo se comportan los suelos actuales de la Campiña: las arcillas expansivas pueden agrietarse al secarse y los carbonatos abundan en las albarizas. Estas propiedades ayudan a explicar el trabajo agrícola, pero el calendario no identifica los cultivos de cada localidad en 970."], ["La historia de una casa y sus objetos", "¿Qué podría descubrir un arqueólogo dentro de una vivienda de hace mil años?", "Una olla rota, los restos de un muro o los huesos de una comida pueden contar mucho sobre personas cuyos nombres nunca aparecieron en una crónica. Las excavaciones de Cercadilla, en Córdoba, han permitido estudiar decenas de viviendas y calles. Sus diferentes dimensiones nos recuerdan que no existía una única forma de vivir.", "Los constructores podían utilizar tierra, piedra, madera y cal. El tapial se fabrica compactando tierra dentro de un molde; el adobe se prepara en bloques. El espesor y las propiedades de los muros influyen en la transmisión del calor. En la cocina, ollas y cazuelas servían para preparar alimentos, las tinajas facilitaban el almacenamiento y los ataifores eran recipientes destinados al servicio.", "Examina los objetos de la exposición y piensa en su función. Secar o salar alimentos reduce el agua disponible para muchos microorganismos, mientras que el calor transforma los ingredientes. Estas explicaciones científicas ayudan a comprender prácticas históricas. Las viviendas excavadas en Córdoba son testimonios urbanos: no debemos confundirlas con una reconstrucción exacta de todas las casas rurales de la Campiña."], ["Las mentes del Califato", "¿Podía una persona dominar las matemáticas y no ser dueña de su propia vida?", "En la Córdoba califal, un libro necesitaba personas capaces de copiarlo, comprenderlo y transmitirlo. Una observación astronómica exigía conocimientos geométricos. Identificar una planta medicinal podía requerir la colaboración de especialistas de varias lenguas. El conocimiento no era obra de una sola persona ni de una sola tradición.", "Lubna destacó como escriba y por su competencia aritmética. Una astrónoma cuyo nombre desconocemos adquirió formación especializada en el entorno de al-Ḥakam II. Ambas permiten comprender una contradicción: una persona esclavizada podía poseer conocimientos extraordinarios sin disfrutar de libertad jurídica. Ṣubḥ, por su parte, estuvo vinculada al poder dinástico; el Bote de Zamora de 964 conserva una inscripción relacionada con ella.", "Recorre las aportaciones de mujeres y hombres de Córdoba. Distingue las obras producidas antes de 970 de las que aparecieron después, como los estudios farmacológicos de Ibn Juljul o la enciclopedia médica de Abulcasis. Al final, compara las oportunidades de formación, propiedad y autonomía. La falta de un nombre en las crónicas no significa que aquella persona no contribuyera a la sociedad."], ["Transformar la materia, dominar el agua", "¿Cómo conseguían conducir agua, fabricar colores y construir sin máquinas eléctricas?", "Una fuente de bronce que deja salir agua y un recipiente de cerámica decorado esconden decisiones técnicas. En Madīnat al-Zahrāʾ se aprovecharon conducciones romanas para el abastecimiento de la ciudad. El agua puede desplazarse por gravedad si existe un desnivel adecuado, pero elevarla exige aportar energía.", "Los talleres también sabían transformar materiales mediante el fuego. Los análisis de cerámicas amarillas de Madīnat al-Zahrāʾ fechadas aproximadamente entre 960 y 980 han identificado estannato de plomo. En otras decoraciones, los compuestos de cobre y manganeso pueden originar distintos colores. El óxido de estaño puede dar opacidad al vidriado. La química actual permite estudiar esas elecciones técnicas sin atribuir a los artesanos nuestro lenguaje molecular.", "Examina los testimonios de ingeniería y cerámica. Pregúntate qué materiales y fuentes de energía necesitaban quienes los fabricaban. Los laboratorios del agua y de los artesanos permiten profundizar en esos procesos mediante modelos seguros, separados de las técnicas históricas."], ["Cuando las ideas viajaban a Córdoba", "¿Qué ocurre cuando un libro llega a un lugar donde no se conocen todas sus palabras?", "Hacia 948–949 llegó a Córdoba un códice griego de Dioscórides, un tratado sobre sustancias medicinales. Traducirlo exigía algo más que buscar palabras equivalentes: era necesario reconocer plantas y otros productos. Ḥasdāy ibn Šaprūṭ, el monje Nicolás y otros especialistas participaron en esa tarea, según el relato histórico transmitido por Ibn Juljul.", "La astronomía planteaba otros desafíos. Un astrolabio planisférico transforma la representación de la esfera celeste en un plano y permite resolver problemas relacionados con la altura de los astros y el tiempo. Una sombra también contiene información: su longitud depende de la altura del Sol. Observarla permite conectar geometría y naturaleza.", "Explora los instrumentos y manuscritos. Algunas piezas conservadas pertenecen a generaciones posteriores a 970, pero ilustran principios que ayudan a comprender la tradición científica cordobesa. En los laboratorios podrás investigar esos principios sin confundir las explicaciones actuales con los conocimientos exactos de una persona medieval."], ["Una laguna que conserva el tiempo", "¿Cómo puede Zóñar contarnos algo sobre una época sin estaciones meteorológicas?", "Cerca de Aguilar, la laguna de Zóñar guarda bajo el agua materiales que se han acumulado durante siglos. Cada depósito puede contener minerales, restos orgánicos y otras señales ambientales. Los investigadores extraen columnas de sedimento y comparan su composición para reconstruir cambios en el clima y la química del agua.", "La unidad sedimentaria 4 del estudio del testigo, situada aproximadamente entre 230 y 289 centímetros de profundidad, se relaciona con un intervalo de unos 600 a 1200 d. C. Dentro de ese intervalo se encuentra 970. Los estudios indican condiciones medievales relativamente áridas, pero no permiten afirmar que ese año concreto hubiera una sequía ni conocer el nivel exacto de la laguna.", "Explora las capas del testigo. Si el agua se evapora, los solutos pueden concentrarse y algunos minerales precipitar cuando se alcanza la sobresaturación. Este proceso ayuda a interpretar ciertos sedimentos. El laboratorio de Zóñar permite estudiar el mecanismo y distinguir una tendencia climática de un acontecimiento meteorológico puntual."], ["Viajar antes de las carreteras modernas", "¿Elegirías el camino más corto si tuvieras que transportar una carga?", "Los caminos conectaban asentamientos, mercados y centros de poder. Las personas transportaban mercancías, noticias y conocimientos. La continuidad general del corredor Córdoba–Écija–Sevilla, vinculado a la antigua Vía Augusta, aparece en la síntesis histórica del IECA. Otras conexiones regionales se conocen por noticias de distintas épocas.", "El relieve condiciona el desplazamiento. Subir una pendiente transportando una carga requiere aumentar su energía potencial gravitatoria. Una ruta más larga con menos ascenso puede exigir menos trabajo contra la gravedad, aunque la distancia, los vados, el agua y el estado del suelo también importan.", "Compara los perfiles y las capas del mapa. Los itinerarios del siglo XII sirven para conocer una época posterior, no para demostrar que todos esos caminos existían en 970. Las líneas representan conexiones aproximadas y los perfiles proceden del terreno actual. Juntos permiten investigar posibilidades, sin convertirlas en certezas históricas."], ["Los muros también tienen biografía", "¿Cómo sabemos qué parte de un castillo es más antigua?", "En la fortaleza de Aguilar se superponen siglos de historia. Las noticias escritas sitúan Bulay antes de 970, pero buena parte de los restos visibles pertenece a reformas posteriores. Para reconstruir esa sucesión, los arqueólogos estudian cómo se relacionan muros, suelos, cortes y rellenos.", "Si una zanja atraviesa un muro, la apertura de la zanja es posterior al muro. Si una moneda aparece en un relleno y su asociación es segura, la fecha de acuñación ofrece un límite: el relleno no puede haberse depositado antes de esa fecha. No indica necesariamente el año exacto de la obra.", "Explora el corte estratigráfico didáctico y distingue cada fase. La ciencia moderna también puede caracterizar los materiales: la difracción de rayos X identifica fases cristalinas y la fluorescencia de rayos X informa sobre los elementos presentes. Son ejemplos de herramientas arqueométricas, no resultados que atribuyamos a todos los muros de Bulay."], ["Investigar es aprender a distinguir pruebas", "¿Qué diferencia hay entre una historia convincente y una historia demostrada?", "Una crónica puede describir una recepción en la corte; una moneda puede conservar el nombre de quien la mandó acuñar; un sedimento puede registrar cambios ambientales. Las tres fuentes hablan del pasado, pero responden a preguntas diferentes.", "Una moneda fechada en 969–970 demuestra que hubo una emisión en ese momento, no que llegara a una casa concreta de la Campiña. Un mapa elaborado hoy puede reunir datos medievales, pero no es un mapa dibujado por sus habitantes. Incluso una crónica antigua refleja la perspectiva de quien la escribió y ha podido llegar a nosotros a través de copias.", "Compara las evidencias del museo y consulta sus referencias. Pregunta siempre cuándo se produjo el testimonio, qué información aporta y qué datos necesitarías para comprobar una interpretación. Así podrás acercarte a la historia de tu entorno como investigador, no solo como lector."]];
  function renderRoom(number) {
    const chapter = coleccion[number - 1];
    const cover = covers[number - 1];
    const blocks = sections(chapter.text);
    if(number===7) blocks.forEach(b=>{b.lines=b.lines.filter(l=>! /Fátima bint Zakariy|Fāṭima bint Zakari/i.test(l));});
    const article = byId('article');
    article.className = 'sala-' + number;
    article.innerHTML = '<header class="galleryhead' + (cover ? ' withart' : '') + '"><div><p class="eyebrow">Sala ' + number + ' de 13 · Atlas 970</p><h1>' + escape(number===7?'Conocimiento, poder y desigualdad':chapter.title) + '</h1><p>' + escape(visitorStories[number-1][0]) + '</p></div>' + (cover ? art(cover) : '') + '</header><div class="exhibits"></div><nav class="sourcenav" aria-label="Continuar la visita"></nav>';
    const exhibits = article.querySelector('.exhibits');
    const story = visitorStories[number-1];
    const opening = document.createElement('section');
    opening.className = 'feature museum-panel visitor-story';
    opening.innerHTML = '<p class="eyebrow">Comienza el recorrido</p><h2>'+escape(story[1])+'</h2>'+story.slice(2).map((t,i)=>'<p'+(i===2?' class="museum-proof"':'')+'>'+escape(t)+'</p>').join('');
    exhibits.append(opening);

    const card = (title, body, className = 'feature', id = '') => {
      const section = document.createElement('section');
      section.className = className;
      if (id) section.id = id;
      section.innerHTML = '<h2>' + escape(title) + '</h2>' + body;
      exhibits.append(section);
      return section;
    };
    if (number === 1) {
      card('El paisaje sobre el mapa', '<a class="atlas-banner" href="#atlas"><span>Explorar las cotas y las pendientes en el atlas</span></a>');
      renderTerritoryExplorer(exhibits);
      renderTerritoryEvidence(exhibits);
    }
    if (number === 2) organizationMuseum(exhibits);
    if (number === 3) settlementsMuseum(exhibits);
    if (number === 4) societyMuseum(exhibits);
    if(number===5) agricultureMuseum(exhibits);
    if(number===6) dailyMuseum(exhibits);
    if(number===7) peopleMuseum(exhibits);
    if(number===8) technologyMuseum(exhibits);
    if(number===9) knowledgeMuseum(exhibits);
    if(number===10) environmentMuseum(exhibits);
    if(number===11) roadsMuseum(exhibits);
    if(number===12) archaeologyMuseum(exhibits);
    if(number===13) sourcesMuseum(exhibits);
    const reading = document.createElement("details");
    reading.className="feature museum-reading";
    const narrative = publicNarratives[number-1];
    reading.innerHTML='<summary>Ampliar la investigación: conceptos y evidencias</summary><section><h3>'+escape(narrative[0])+'</h3>'+narrative.slice(1).map(t=>'<p>'+escape(t)+'</p>').join('')+'</section>';
    exhibits.append(reading);
    if (number === 10) window.renderZonar(byId('zonar-room'));
    const nav = article.querySelector('.sourcenav');
    const activity = links[number];
    if (activity) nav.innerHTML += '<a class="primary" href="#' + activity[0] + '">' + activity[1] + '</a>';
    if (number === 8) nav.innerHTML += '<a href="#ciencia/artesanos/cal">Explorar el ciclo químico de la cal</a>';
    if (number === 9) nav.innerHTML += '<a href="#ciencia/botica">Entrar en el herbario medicinal</a>';
    if (refs[number - 1].length) {
      const library = sections(coleccion[12].text).filter(block => /^[LF]\d+\./.test(block.title));
      nav.innerHTML += '<details><summary>Fuentes de la sala</summary><ul>' + refs[number - 1].map(id =>
        '<li><a href="#archivo/fuente-' + id + '">' + escape(library[id - 1].title) + '</a></li>'
      ).join('') + '</ul></details>';
    }
    if (number < 13) nav.innerHTML += '<a href="#sala/' + (number + 1) + '">Sala siguiente</a>';
  }

  function documentPhoto(file, alt, credit) {
    const encoded = encodeURIComponent(file.replaceAll(' ', '_'));
    const record = 'https://commons.wikimedia.org/wiki/File:' + encoded;
    const image = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encoded + '?width=700';
    return '<figure class="document-photo"><img src="' + image + '" alt="' + escape(alt) + '" class="awaiting-photo" referrerpolicy="no-referrer" onload="this.classList.remove(&quot;awaiting-photo&quot;)" onerror="this.hidden=true"><figcaption>' + escape(alt) + ' · <a href="' + record + '">' + escape(credit) + '</a></figcaption></figure>';
  }
  window.atlasPhoto = documentPhoto;
  const viewer = byId('object-viewer');
  byId('article').addEventListener('click', event => {
    const link = event.target.closest('figure a');
    if (!link || !link.getAttribute('href').startsWith('recursos/')) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const figure = link.closest('figure').cloneNode(true);
    const clonedLink = figure.querySelector('a');
    clonedLink.replaceWith(clonedLink.querySelector('img'));
    viewer.querySelector('div').replaceChildren(figure);
    viewer.showModal();
  });


  function initMap() {
    const map = cartografia970;
    const svg = byId('geo');
    const [west, south, east, north] = map.bounds;
    const xy = ([lon, lat]) => [1000 * (lon - west) / (east - west), 800 * (north - lat) / (north - south)];
    const add = (parent, name, attributes) => {
      const element = document.createElementNS('http://www.w3.org/2000/svg', name);
      Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
      parent.append(element);
      return element;
    };
    const world = add(svg, 'g', {});
    add(world, 'image', { href: 'cartografia/relieve.webp', width: 1000, height: 800, preserveAspectRatio: 'none' });
    const trace = (points, close = false) => points.map((point, index) => (index ? 'L' : 'M') + xy(point).map(value => value.toFixed(2)).join(' ')).join('') + (close ? 'Z' : '');
    const paths = {
      LineString: points => trace(points),
      MultiLineString: lines => lines.map(line => trace(line)).join(''),
      Polygon: rings => rings.map(ring => trace(ring, true)).join(''),
      MultiPolygon: polygons => polygons.flatMap(polygon => polygon.map(ring => trace(ring, true))).join('')
    };
    const layers = [
      ['rios', 'Ríos y arroyos actuales', '#73cae8', 'none', '.65', true],
      ['agua', 'Masas de agua actuales', '#73cae8', '#316e91', '.65', true],
      ['caminosX', 'Siglo X · trazado aproximado (IECA)', '#ffd77d', 'none', '2.5', false],
      ['caminosXII', 'Siglo XII · comparación posterior (IECA)', '#b6d9ff', 'none', '2', false]
    ];
    for (const [key, title, stroke, fill, width, visible] of layers) {
      const group = add(world, 'g', { stroke, fill, 'stroke-width': width, 'fill-rule': 'evenodd' });
      const d = (key==='caminosX'?window.viario970.x:key==='caminosXII'?window.viario970.xii:map.layers[key]).map(({ geometry }) => paths[geometry.type](geometry.coordinates)).join('');
      add(group, 'path', { d, 'stroke-dasharray': key === 'caminosX' ? '8 5' : key === 'caminosXII' ? '3 6' : 'none' });
      toggleLayer(title, group, visible, stroke);
    }
    function toggleLayer(title, group, visible, color) {
      const label = document.createElement('label');
      const control = document.createElement('input');
      const key = document.createElement('span');
      key.className = 'layer-key';
      key.style.background = color;
      control.type = 'checkbox';
      control.checked = visible;
      control.onchange = () => { group.style.display = control.checked ? '' : 'none'; };
      control.onchange();
      label.append(control, key, title);
      byId('layers').append(label);
    }
    let zoom = 1, x = 0, y = 0;
    const kmAcross = (east - west) * 111.32 * Math.cos((south + north) * Math.PI / 360);
    const render = () => {
      x = Math.max(1000 * (1 - zoom), Math.min(0, x));
      y = Math.max(800 * (1 - zoom), Math.min(0, y));
      world.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + zoom + ')');
      const distance = zoom >= 5 ? 2 : zoom >= 2.5 ? 5 : 10;
      const scale = byId('map-scale');
      scale.style.width = (100 * distance * zoom / kmAcross) + '%';
      scale.textContent = distance + ' km';
    };
    const position = (px, py) => {
      const col = Math.floor(px / 1000 * terreno970.w);
      const row = Math.floor(py / 800 * terreno970.h);
      const i = row * terreno970.w + col;
      const altitude = terreno970.altura[i], slope = terreno970.pendiente[i];
      if (col < 0 || col >= terreno970.w || row < 0 || row >= terreno970.h || altitude == null || slope == null) return;
      byId('ground-reading').textContent = 'Terreno actual · Altitud media ' + Math.round(altitude) + ' m · Pendiente media ' + slope.toLocaleString('es-ES') + '°';
    };
    const select = (point, center) => {
      if (!point) return;
      byId('places').value = point.id;
      byId('placeTitle').textContent = point.grupo === 'historico' ? point.nombre_historico : point.referencia_actual;
      byId('placeText').innerHTML = publicEnclave(point);
      byId('placeSource').href = point.fuente;
      const coords = point.posicion || point.referencia;
      if (center && coords) {
        const [px, py] = xy(coords);
        zoom = Math.max(2, zoom);
        x = 500 - px * zoom;
        y = 400 - py * zoom;
        position(px, py);
        render();
      }
    };
    const groups = [
      ['historico','Entidades históricas','#ffd080',true],
      ['arqueologico','Enclaves arqueológicos','#f4947b',false],
      ['referencia','Nombres actuales','#9de5ee',false]
    ];
    for (const [type, title, color, visible] of groups) {
      const group = add(world, 'g', {});
      toggleLayer(title, group, visible, color);
      const points = type === 'referencia' ? enclaves970.filter(p => p.referencia || (p.grupo === 'historico' && p.posicion)) : enclaves970.filter(p => p.grupo === type && p.posicion);
      for (const point of points) {
        const modern = type === 'referencia';
        const [cx, cy] = xy(modern ? point.referencia || point.posicion : point.posicion);
        const label = modern ? point.referencia_actual : point.nombre_historico || point.referencia_actual;
        const mark = add(group, 'g', { tabindex: 0, role: 'button', 'aria-label': label, class: 'map-mark' });
        add(mark, 'circle', { cx, cy, r: 12, fill: 'transparent' });
        if (type === 'arqueologico') add(mark, 'rect', { x: cx-5, y: cy-5, width: 10, height: 10, fill: color, stroke: '#172d26' });
        else add(mark, 'circle', { cx, cy, r: 6, fill: color, stroke: '#172d26', 'stroke-width': 2 });
        add(mark, 'text', { x: cx + 9, y: cy + (modern ? 16 : -8), fill: '#fff', 'font-size': 14, 'paint-order': 'stroke', stroke: '#172d26', 'stroke-width': 3 }).textContent = label;
        mark.onclick = () => select(point, true);
        mark.onkeydown = event => {
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(point, true); }
        };
      }
    }
    for (const point of enclaves970) byId('places').add(new Option(point.grupo === 'historico' ? point.nombre_historico : point.referencia_actual, point.id));
    const changeZoom = factor => {
      const previous = zoom;
      zoom = Math.max(1, Math.min(8, zoom * factor));
      x = 500 - (500 - x) * zoom / previous;
      y = 400 - (400 - y) * zoom / previous;
      render();
    };
    byId('plus').onclick = () => changeZoom(1.35);
    byId('minus').onclick = () => changeZoom(1 / 1.35);
    byId('reset').onclick = () => { zoom = 1; x = 0; y = 0; render(); };
    byId('places').onchange = event => select(enclaves970.find(point => point.id === event.target.value), true);
    let drag;
    svg.onpointerdown = event => {
      if (event.target.closest('[role=button]')) return;
      drag = [event.clientX, event.clientY, x, y];
      svg.setPointerCapture(event.pointerId);
    };
    svg.onpointermove = event => {
      if (!drag) return;
      const scale = svg.getBoundingClientRect().width / 1000;
      x = drag[2] + (event.clientX - drag[0]) / scale;
      y = drag[3] + (event.clientY - drag[1]) / scale;
      render();
    };
    svg.onpointerup = event => {
      if (drag && Math.hypot(event.clientX - drag[0], event.clientY - drag[1]) < 4) {
        const box = svg.getBoundingClientRect();
        position(((event.clientX - box.left) * 1000 / box.width - x) / zoom, ((event.clientY - box.top) * 800 / box.height - y) / zoom);
      }
      drag = null;
    };
    svg.onpointercancel = () => { drag = null; };
    svg.addEventListener('keydown', event => {
      const directions = { ArrowLeft:[60,0], ArrowRight:[-60,0], ArrowUp:[0,60], ArrowDown:[0,-60] };
      if (event.target !== svg || !directions[event.key]) return;
      event.preventDefault();
      const [dx, dy] = directions[event.key];
      x += dx; y += dy; render();
    });
    byId('relief3d').ontoggle = () => { if (byId('relief3d').open) drawTerrain(); };
    ['terrain-angle','terrain-tilt','terrain-exaggeration','terrain-zoom'].forEach(id => {
      const node = byId(id);
      if (node) node.oninput = drawTerrain;
    });
    const setTerrainView = values => {
      Object.entries(values).forEach(([id, value]) => { const node = byId(id); if (node) node.value = value; });
      drawTerrain();
    };
    if (byId('terrain-reset-view')) byId('terrain-reset-view').onclick = () => setTerrainView({
      'terrain-angle': 36,
      'terrain-tilt': 52,
      'terrain-exaggeration': 4.5,
      'terrain-zoom': 110
    });
    if (byId('terrain-top-view')) byId('terrain-top-view').onclick = () => setTerrainView({
      'terrain-angle': 8,
      'terrain-tilt': 68,
      'terrain-exaggeration': 2,
      'terrain-zoom': 115
    });
    render();
    select(enclaves970[0], false);
    return id => { if (zoom === 1 || byId('places').value !== id) select(enclaves970.find(point => point.id === id), true); };
  }

  const chapterStraps = [
    'Relieve, agua y posiciones estratégicas',
    'Distritos, coras y poder político',
    'Topónimos, fortificaciones y memoria del poblamiento',
    'La corte, el trabajo y las jerarquías sociales',
    'El año agrícola y los ritmos estacionales',
    'Objetos, técnicas y consumo de prestigio',
    'Quién podía aprender, escribir y dejar memoria',
    'Agua conducida, energía y soluciones técnicas',
    'Astronomía, traducción, medicina y observación',
    'Sedimentos, clima y cambios de larga duración',
    'Itinerarios, pendientes y conexiones territoriales',
    'Muros, estratos y lectura arqueológica',
    'Cómo se sostiene una afirmación histórica'
  ];
  const museumImages = [
    ['cartografia/relieve.webp','Relieve actual · IGN–CNIG'],['recursos/02_coras_IECA.webp','Mapa histórico · IECA'],['recursos/03_distritos_IECA.webp','Distritos · IECA'],['recursos/laboratorios/medina.jpg','Madīnat al-Zahrāʾ · Ana Rey, CC BY-SA 2.0'],['recursos/calendario.svg','Calendario de 961 · esquema del proyecto'],['recursos/06_bote_califal.webp','Marfil califal · The Met, 1970.324.5'],['recursos/museo/vidas.svg','Composición temática · escritura, formación y libertad'],['recursos/laboratorios/ciervo.jpg','Bronce califal · Zarateman, CC0'],['recursos/laboratorios/astrolabio.jpg','Astrolabio · ejemplo histórico comparativo posterior'],['cartografia/lagunas.webp','Lagunas actuales · IECA / IGN–CNIG'],['recursos/11_viario_IECA.webp','Viario medieval · IECA'],['recursos/06_bote_califal.webp','Objeto califal · The Met, 1970.324.5 · contexto material'],['recursos/10_intervalo_zonar.webp','Registro de Zóñar · síntesis científica']
  ];
  const museumGroups = [['I','El territorio habitado',[0,1,2]],['II','Las vidas del Califato',[3,4,5,6]],['III','El conocimiento y el paisaje',[7,8,9,10]],['IV','Las huellas de la historia',[11,12]]];
  byId('chapters').innerHTML = museumGroups.map(([roman,title,indices])=>`<section class="museum-wing"><header><span>${roman}</span><h2>${title}</h2></header><div class="museum-rooms">${indices.map(i=>{const [src,credit]=museumImages[i];return `<a class="museum-room" href="#sala/${i+1}"><figure><img loading="lazy" src="${src}" alt="${escape(credit)}" onerror="this.onerror=null;this.src='recursos/03_distritos_IECA.webp';this.alt='Mapa de distritos del IECA';this.nextElementSibling.textContent='Mapa de distritos · IECA (imagen alternativa)' "><figcaption>${escape(credit)}</figcaption></figure><div class="museum-room-copy"><div class="museum-room-meta"><span class="museum-room-index">${String(i+1).padStart(2,'0')}</span><span>${themes[i][1]}</span></div><h3>${escape(i===6?'Conocimiento, poder y desigualdad':coleccion[i].title)}</h3><p>${summaries[i]}</p><span class="museum-room-enter">Explorar sala <span aria-hidden="true">→</span></span></div></a>`;}).join('')}</div></section>`).join('');
  function drawTerrain() {
    const canvas = byId('terrain-canvas');
    if (!canvas || typeof terreno970 === 'undefined') return;
    const ctx = canvas.getContext('2d');
    const { w, h, altura } = terreno970;
    if (!terreno970._stats) {
      let min = Infinity, max = -Infinity;
      for (const value of altura) {
        if (value == null || Number.isNaN(value)) continue;
        if (value < min) min = value;
        if (value > max) max = value;
      }
      terreno970._stats = { min, max, span: Math.max(1, max - min) };
    }
    const stats = terreno970._stats;
    const angle = Number(byId('terrain-angle')?.value || 36) * Math.PI / 180;
    const tilt = Number(byId('terrain-tilt')?.value || 52) * Math.PI / 180;
    const exaggeration = Number(byId('terrain-exaggeration')?.value || 4.5);
    const zoom = Number(byId('terrain-zoom')?.value || 110) / 100;
    const sin = Math.sin(angle), cos = Math.cos(angle);
    const plane = Math.max(canvas.width / (w * 1.55), canvas.height / (h * 1.22)) * zoom;
    const vertical = plane * 0.30 * exaggeration;
    const centerX = canvas.width * 0.52;
    const centerY = canvas.height * 0.70;
    const dataAt = (column, row) => {
      if (column < 0 || column >= w || row < 0 || row >= h) return null;
      const value = altura[row * w + column];
      return value == null || Number.isNaN(value) ? null : value;
    };
    const project = (column, row, z) => {
      const x0 = column - (w - 1) / 2;
      const y0 = row - (h - 1) / 2;
      const xr = x0 * cos - y0 * sin;
      const yr = x0 * sin + y0 * cos;
      return [
        centerX + xr * plane,
        centerY + yr * plane * Math.sin(tilt) - (z - stats.min) * vertical / stats.span,
        yr
      ];
    };
    const surfaceColor = (ratio, intensity) => {
      const hue = 154 - ratio * 84;
      const sat = 28 + ratio * 14;
      const light = clamp(28 + ratio * 46 + intensity * 12, 18, 78);
      return `hsl(${hue} ${sat}% ${light}%)`;
    };
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, '#153543');
    sky.addColorStop(0.55, '#183845');
    sky.addColorStop(1, '#102630');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(220, 198, 131, 0.14)';
    ctx.fillRect(0, canvas.height * 0.72, canvas.width, canvas.height * 0.28);

    const quads = [];
    for (let row = 0; row < h - 1; row++) {
      for (let column = 0; column < w - 1; column++) {
        const z00 = dataAt(column, row), z10 = dataAt(column + 1, row), z11 = dataAt(column + 1, row + 1), z01 = dataAt(column, row + 1);
        if ([z00, z10, z11, z01].some(value => value == null)) continue;
        const avg = (z00 + z10 + z11 + z01) / 4;
        const ratio = (avg - stats.min) / stats.span;
        const dzdx = (z10 + z11 - z00 - z01) * 0.5;
        const dzdy = (z01 + z11 - z00 - z10) * 0.5;
        const nx = -dzdx * exaggeration * 0.06;
        const ny = -dzdy * exaggeration * 0.06;
        const nz = 1;
        const length = Math.hypot(nx, ny, nz) || 1;
        const normal = [nx / length, ny / length, nz / length];
        const light = [-0.55, -0.40, 0.73];
        const intensity = clamp(normal[0] * light[0] + normal[1] * light[1] + normal[2] * light[2], -0.5, 1);
        quads.push({
          depth: row + column,
          fill: surfaceColor(ratio, intensity),
          stroke: `hsla(${150 - ratio * 90} 25% ${clamp(20 + ratio * 20, 18, 40)}% / 0.25)`,
          points: [
            project(column, row, z00),
            project(column + 1, row, z10),
            project(column + 1, row + 1, z11),
            project(column, row + 1, z01)
          ]
        });
      }
    }
    quads.sort((a, b) => a.points[0][2] - b.points[0][2]);
    for (const quad of quads) {
      ctx.beginPath();
      quad.points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.closePath();
      ctx.fillStyle = quad.fill;
      ctx.fill();
      ctx.strokeStyle = quad.stroke;
      ctx.stroke();
    }

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.06, canvas.height * 0.84);
    ctx.lineTo(canvas.width * 0.94, canvas.height * 0.84);
    ctx.stroke();
    ctx.restore();

    const points = (typeof cartografia970 !== 'undefined' && Array.isArray(cartografia970.points)) ? cartografia970.points : [];
    const bounds = typeof cartografia970 !== 'undefined' ? cartografia970.bounds : null;
    if (bounds && points.length) {
      const [west, south, east, north] = bounds;
      ctx.font = '600 13px system-ui';
      for (const point of points.slice(0, 5)) {
        const lon = point.xy ? point.xy[0] : (point.posicion ? point.posicion[0] : null);
        const lat = point.xy ? point.xy[1] : (point.posicion ? point.posicion[1] : null);
        if (lon == null || lat == null) continue;
        const column = clamp((lon - west) / (east - west) * (w - 1), 0, w - 1);
        const row = clamp((north - lat) / (north - south) * (h - 1), 0, h - 1);
        const z = dataAt(Math.round(column), Math.round(row));
        if (z == null) continue;
        const [x, y] = project(column, row, z);
        const label = point.historical || point.nombre_historico || point.name || point.referencia_actual;
        const metrics = ctx.measureText(label);
        const boxW = metrics.width + 14;
        ctx.fillStyle = 'rgba(9, 22, 28, 0.76)';
        ctx.fillRect(x + 8, y - 24, boxW, 20);
        ctx.fillStyle = '#f8efe1';
        ctx.fillText(label, x + 15, y - 10);
        ctx.beginPath();
        ctx.arc(x, y, 4.8, 0, Math.PI * 2);
        ctx.fillStyle = '#f2d18e';
        ctx.fill();
        ctx.strokeStyle = '#173039';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    ctx.fillStyle = '#f3e5c8';
    ctx.font = '700 15px system-ui';
    ctx.fillText('Relieve actual · modelo 3D orientable', 24, 30);
    ctx.font = '12px system-ui';
    ctx.fillStyle = 'rgba(243,229,200,0.88)';
    ctx.fillText('MDT25 IGN–CNIG · giro libre, inclinación, escala y exageración vertical', 24, 49);
    const caption = byId('terrain-caption');
    if (caption) caption.textContent = `Terreno actual renderizado a partir del MDT25 del IGN–CNIG. Giro ${Math.round(Number(byId('terrain-angle')?.value || 36))}°, inclinación ${Math.round(Number(byId('terrain-tilt')?.value || 52))}° y exageración vertical ×${Number(byId('terrain-exaggeration')?.value || 4.5).toLocaleString('es-ES')}.`;
  }

  const library = sections(coleccion[12].text).filter(block => /^[LF]\d+\./.test(block.title));
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function renderArchive(query = '') {
    const q = normalize(query.trim());
    byId('archive-items').innerHTML = library.map((block, i) => {
      if (!normalize(block.title + ' ' + block.lines.join(' ')).includes(q)) return '';
      const related = refs.map((ids,index) => ids.includes(i+1) ? index : -1).filter(index => index >= 0);
      return '<details id="fuente-' + (i+1) + '"><summary>' + escape(block.title) + '</summary>' + block.lines.map(line => paragraph(line)).join('') +
        (related.length ? '<ul>' + related.map(index => '<li><a href="#sala/' + (index+1) + '">' + escape(coleccion[index].title) + '</a></li>').join('') + '</ul>' : '') + '</details>';
    }).join('') || '<p>No se han encontrado documentos para esa búsqueda.</p>';
  }
  byId('archive-query').oninput = event => renderArchive(event.target.value);
  renderArchive();
  let mapLoader;
  let previousPath;
  const scrollPositions = new Map();
  async function route() {
    const path = location.hash.slice(1) || 'inicio';
    const [page, sub, anchor] = path.split('/');
    if (page === 'contenido') return;
    if (previousPath && previousPath !== path) scrollPositions.set(previousPath, window.scrollY);
    previousPath = path;
    const room = Number(sub);
    const validRoom = /^\d+$/.test(sub || '') && Number.isInteger(room) && room >= 1 && room <= coleccion.length;
    const view = page === 'sala' ? (validRoom ? 'sala' : 'historia') : ['atlas','historia','ciencia','archivo'].includes(page) ? page : 'inicio';
    document.querySelectorAll('main > section').forEach(section => { section.hidden = section.id !== view; });
    document.querySelectorAll('.masthead nav a').forEach(link => {
      const current = view === 'sala' ? '#historia' : '#' + view;
      if (link.hash === current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (view === 'sala') renderRoom(room);
    if (view === 'ciencia') window.selectLab([sub, anchor].filter(Boolean).join('/'));
    if (view === 'atlas') {
      if (!mapLoader) mapLoader = Promise.all([loadAtlasScript('cartografia/capas.js'),loadAtlasScript('cartografia/terreno.js')]).then(initMap);
      try {
        const locate = await mapLoader;
        if (previousPath === path && sub) locate(sub);
      } catch {
        byId('ground-reading').textContent = 'No se ha podido cargar la cartografía.';
        mapLoader = undefined;
      }
    }
    if (previousPath !== path) return;
    const targetId = view === 'archivo' ? sub : room === 13 ? anchor : null;
    if (targetId && /^fuente-\d+$/.test(targetId)) {
      if (view !== 'archivo') { location.replace('#archivo/' + targetId); return; }
      byId('archive-query').value = '';
      renderArchive();
      const target = byId(targetId);
      if (target) { target.open = true; target.scrollIntoView(); return; }
    }
    window.scrollTo(0, scrollPositions.get(path) || 0);
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', route);
})();
