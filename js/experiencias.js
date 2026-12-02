(() => {
  const experiences = [
    ['agua','Los ingenieros del agua','La ciudad palatina de Madīnat al-Zahrāʾ aprovechó una conducción romana. Allí donde el punto de entrega queda por encima del cauce, elevar el agua requiere una máquina y energía. Los cervatillos de bronce conservados en el conjunto muestran otro uso del abastecimiento: alimentar surtidores.','8',['agua-estudio','Una huerta a mayor cota'],['acequia','Entregar el agua por gravedad']],
    ['botica','La botica del Califato','Un relato transmitido por Ibn Abī Uṣaybiʿa sitúa la recepción de un códice griego de Dioscórides hacia 948–949. Identificar las sustancias exigía comparar nombres, formas y procedencias.','9',['botica-estudio','Herbario y taller']],
    ['cielo','Los astrónomos de al-Andalus','Un gnomon convierte la sombra en una medida. Un astrolabio permite relacionar observaciones angulares con coordenadas celestes. El ejemplar de Toledo de 1068 sirve aquí como comparación posterior.','9',['astronomia','Observar el Sol']],
    ['artesanos','Los secretos de los artesanos','La decoración vidriada y los morteros admiten preguntas distintas. Una sección microscópica permite comparar capas de un vidriado. Las transformaciones de la cal explican por qué un mortero puede endurecer.','8',['vidriado','Leer un vidriado'],['cal','Comprender el mortero']],
    ['zonar','La memoria ambiental de Zóñar','Las partículas, minerales y restos biológicos que se depositan en una laguna forman un registro. La geología y la química permiten interpretarlo a escala de generaciones.','10',['testigo','Examinar el testigo'],['balance','Cambiar el balance hídrico']]
  ];
  const aliases = {hidraulica:'agua',acequia:'agua/acequia',herbario:'botica',astronomia:'cielo',cal:'artesanos/cal',balance:'zonar/balance',calor:'artesanos',reserva:'agua',pendiente:'agua',evidencias:'zonar',estratos:'zonar'};
  let lastExperience = 'agua';
  const lastActivity = new Map();
  window.renderExperience = (route, tabs, root) => {
    const [page, activity] = (aliases[route] || route || lastExperience).split('/');
    const selected = experiences.find(exp => exp[0] === page) || experiences[0];
    const [key,title,context,room,...activities] = selected;
    const module = activities.find(item => item[0] === activity) || activities.find(item => item[0] === lastActivity.get(key)) || activities[0];
    lastExperience = key;
    lastActivity.set(key, module[0]);
    tabs.innerHTML = experiences.map(([slug,name]) => '<a href="#ciencia/' + slug + '"' + (slug === key ? ' aria-current="page"' : '') + '>' + name + '</a>').join('');
    window.renderAtlasActivity(module[0]);
    const intro = document.createElement('header');
    intro.className = 'experience-prologue';
    intro.innerHTML = '<div><p class="eyebrow">Evidencia e investigación</p><h2>' + title + '</h2><p>' + context + '</p><a href="#sala/' + room + '">Volver a la sala relacionada</a></div>' +
      (activities.length > 1 ? '<nav aria-label="Actividades de la experiencia">' + activities.map(([id,label]) => '<a href="#ciencia/' + key + '/' + id + '"' + (id === module[0] ? ' aria-current="page"' : '') + '>' + label + '</a>').join('') + '</nav>' : '');
    root.prepend(intro);
  };

  const root = document.getElementById('experiment');
  const number = (value, digits = 1) => value.toLocaleString('es-ES', { maximumFractionDigits: digits });
  window.renderZonar = parent => {
    parent.innerHTML = '<div class="core-study"><div><h3>De la superficie a seis metros</h3><div class="core"></div></div><div class="core-reading" aria-live="polite"></div></div>';
    const core = parent.querySelector('.core');
    const reading = parent.querySelector('.core-reading');
    for (const stratum of estratosZonar) {
      const button = document.createElement('button');
      button.type = 'button';
      button.style.setProperty('--extent', (stratum.cm_inferior - stratum.cm_superior) / 18 + 'rem');
      button.textContent = 'U' + stratum.unidad + ' · ' + stratum.cm_superior + '–' + stratum.cm_inferior + ' cm';
      button.onclick = () => {
        for (const band of core.children) band.setAttribute('aria-pressed', band === button);
        const date = year => year === 'moderno' ? 'actualidad del estudio' : year < 0 ? Math.abs(year) + ' a. C.' : year + ' d. C.';
        reading.innerHTML = '<h3>Unidad ' + stratum.unidad + ' · ' + stratum.ambiente + '</h3><dl><dt>Edad aproximada</dt><dd>' + date(stratum.inicio_aprox) + ' a ' + date(stratum.fin_aprox) + '</dd><dt>Material</dt><dd>' + stratum.litologia + '</dd><dt>Indicadores</dt><dd>' + stratum.geoquimica + '</dd></dl>' + (stratum.unidad === '4' ? '<p>La unidad abarca el año 970. El yeso es compatible con cambios de salinidad y concentración evaporativa. La publicación no permite identificar una lámina concreta de ese año.</p>' : '') + '<a href="https://doi.org/10.1007/s10933-009-9373-0">Martín-Puertas et al. · Tabla 1, p. 408</a>';
      };
      core.append(button);
      if (stratum.unidad === '4') button.click();
    }
  };
  window.addAtlasLab('testigo','Examinar el testigo', () => {
    root.innerHTML = '<h3>Lee las unidades del testigo</h3><p>Compara minerales e indicadores antes de interpretar el ambiente. Las bandas representan intervalos de profundidad publicados.</p><div id="zonar-lab"></div>';
    window.renderZonar(root.querySelector('#zonar-lab'));
  });

  window.addAtlasLab('vidriado','Leer un vidriado', () => {
    root.innerHTML = '<h3>Dos caras de un fragmento</h3><p>Compara los intervalos de óxidos en vidriados estudiados en el dossier. La opacidad, la fusión y el color dependen de la composición y de cómo se prepara y cuece la pieza.</p><div class="material-study"><svg viewBox="0 0 640 280" role="img" aria-label="Sección esquemática de un fragmento cerámico con vidriado en ambas caras"><rect width="640" height="280" fill="#222e35"/><path d="M56 113L581 86 570 197 72 220Z" fill="#c28565"/><path d="M56 104L581 77 581 91 56 119Z" fill="#8ad2b5"/><path d="M72 216L570 194 567 207 73 229Z" fill="#b0a7d2"/><text x="58" y="58" fill="#edf6f1" font-size="21">Vidriado exterior</text><text x="116" y="167" fill="#27201e" font-size="22">Pasta cerámica</text><text x="73" y="259" fill="#edf6f1" font-size="21">Vidriado interior</text></svg><div><label for="oxide">Componente</label><select id="oxide"><option>PbO</option><option>SnO2</option><option>MgO</option><option>CaO</option></select><div id="oxide-read" aria-live="polite"></div></div></div><p>La opacidad puede aumentar por dispersión de la luz en los cristales de óxido de estaño. El óxido de plomo modifica la red vítrea y facilita la fusión. Los intervalos corresponden al conjunto estudiado. La sección es explicativa y sus colores no representan un fragmento analizado.</p><a href="https://upcommons.upc.edu/server/api/core/bitstreams/a5446dbf-6094-4d1e-95d9-1f7a30662364/content">Consultar el estudio de composición</a>';
    const select = root.querySelector('#oxide');
    select.onchange = () => {
      const rows = vidriados970.filter(row => row.componente === select.value);
      root.querySelector('#oxide-read').innerHTML = '<dl>' + rows.map(row => '<dt>Cara ' + row.cara + '</dt><dd>' + (row.min_pct ? row.min_pct + '–' : '&lt; ') + row.max_pct + ' %</dd>').join('') + '</dl>';
    };
    select.onchange();
  });

  window.addAtlasLab('agua-estudio','Una huerta a mayor cota', () => {
    root.innerHTML = '<h3>Llevar agua a dos parcelas</h3><p>La toma de agua se sitúa a 100 m de altitud. En este terreno didáctico, la alberca debe abastecer dos parcelas que necesitan en total 24 m³ al día. Escoge el sistema, considera las pérdidas y comprueba el reparto.</p><div class="water-study"><div><svg viewBox="0 0 720 380" role="img" aria-label="Sección del cauce, elevación, alberca y acequia"><rect width="720" height="380" fill="#213944"/><path id="soil-water" fill="#ac8463"/><path d="M0 300H155V380H0Z" fill="#59a9be"/><path id="water-route" fill="none" stroke="#90d5db" stroke-width="8" stroke-linejoin="round"/><rect id="cistern" width="70" height="33" fill="#88b9d1" stroke="#172c35" stroke-width="4"/><text x="24" y="334" fill="#102936" font-size="22">Cauce</text><text id="cistern-label" x="290" fill="#fff3d4" font-size="21">Alberca</text><text x="570" y="334" fill="#1e2826" font-size="19">Parcelas</text><path id="water-height" fill="none" stroke="#f1ca7e" stroke-width="2"/><text id="water-height-label" x="34" y="249" fill="#ffe1a3" font-size="19"></text></svg><p id="water-finding" aria-live="polite"></p><div class="water-distribution"><label>Parcela A · objetivo 12 m³ <meter id="parcel-a" min="0" max="12" value="0"></meter></label><label>Parcela B · objetivo 12 m³ <meter id="parcel-b" min="0" max="12" value="0"></meter></label></div></div><form><label>Mecanismo <select id="water-device"><option value="gravity">Toma por gravedad</option><option value="wheel" selected>Noria de corriente</option><option value="animal">Rueda de tracción animal</option></select></label><label>Cota de la alberca <input id="water-level" type="number" required min="99" max="108" step=".5" value="103"></label><label>Horas de funcionamiento <input id="water-hours" type="number" required min="1" max="24" value="5"></label><label>Pérdidas en acequia (%) <input id="water-loss" type="number" required min="0" max="60" value="20"></label><label>Reparto a la parcela A (%) <input id="water-share" type="number" required min="0" max="100" value="50"></label><button class="primary" type="submit">Comprobar el abastecimiento</button></form></div><details><summary>Hipótesis, unidades y cálculo</summary><p>Potencia útil por rendimiento supuesto: 100 W × 0,40 para la noria y 160 W × 0,35 para la tracción. Caudal elevado Q = P útil / (ρgΔz), en m³/s, limitado a 3 L/s por captación. El resultado se convierte a L/s y se multiplica por 3,6 para obtener m³/h. El modelo fija máximos de elevación de 4 m y 8 m. La toma por gravedad exige un desnivel descendente mínimo de 0,5 m. Las parcelas se suponen por debajo de la alberca, con necesidades de 12 m³ cada una.</p><p>Los límites, potencias, horarios, cotas y necesidades son parámetros de comparación. No son dimensiones ni rendimientos de una instalación excavada.</p></details>';
    const get = id => root.querySelector('#' + id);
    const form = root.querySelector('form');
    function evaluate() {
      if (!form.checkValidity()) { get('water-finding').textContent = 'Completa los datos dentro de los intervalos indicados.'; return; }
      const lift = +get('water-level').value - 100;
      const device = get('water-device').value;
      const head = device === 'wheel' ? 4 : 8;
      const usable = device === 'gravity' ? lift <= -.5 : lift > 0 && lift <= head;
      const power = device === 'wheel' ? 40 : 56;
      const flow = !usable ? 0 : device === 'gravity' ? 3 : Math.min(3, power / (9.81 * lift));
      const total = flow * 3.6 * +get('water-hours').value * (1 - +get('water-loss').value / 100);
      const a = total * +get('water-share').value / 100;
      get('parcel-a').value = Math.min(12,a);
      get('parcel-b').value = Math.min(12,total-a);
      const usefulPower = usable && device !== 'gravity' ? 9.81 * flow * lift : 0;
      const y = 284 - lift * 19;
      get('soil-water').setAttribute('d','M0 302H168L260 '+(y+28)+'H360L720 315V380H0Z');
      get('cistern').setAttribute('x',270);
      get('cistern').setAttribute('y',y);
      get('cistern-label').setAttribute('y',y-12);
      get('water-height').setAttribute('d','M117 300V'+(y+16)+'M109 300H126M109 '+(y+16)+'H126');
      get('water-height-label').textContent = 'Δz ' + number(lift) + ' m';
      get('water-route').setAttribute('d',usable ? 'M146 296H192V'+(y+16)+'H340L640 349' : '');
      const conclusion = !usable ? 'El mecanismo elegido no salva este desnivel.' : a >= 12 && total-a >= 12 ? 'Las dos parcelas reciben el mínimo requerido.' : 'Al menos una parcela queda por debajo de su necesidad.';
      get('water-finding').textContent = conclusion + ' Caudal: ' + number(flow,2) + ' L/s. Entrega: ' + number(total) + ' m³. Parcela A: ' + number(a) + ' m³. Parcela B: ' + number(total-a) + ' m³.' + (usefulPower ? ' Potencia útil de elevación: ' + number(usefulPower) + ' W.' : '');
    }
    form.onsubmit = event => { event.preventDefault(); evaluate(); };
    form.oninput = evaluate;
    evaluate();
  });

  window.addAtlasLab('botica-estudio','Herbario y taller', () => {
    const plants = [
      ['Laurel','Laurus nobilis','Hojas coriáceas, enteras y aromáticas.','Hojas'],
      ['Romero','Salvia rosmarinus','Hojas estrechas con bordes recurvados.','Hojas'],
      ['Ajo','Allium sativum','Bulbo dividido en dientes.','Bulbo'],
      ['Hierbabuena','Mentha spicata','Hojas opuestas y flores agrupadas en espigas.','Hojas'],
      ['Cilantro','Coriandrum sativum','Umbelas y frutos pequeños de contorno redondeado.','Frutos'],
      ['Olivo','Olea europaea','Hojas opuestas, claras por el envés. El fruto es una drupa.','Hojas y fruto']
    ];
    const steps = [
      ['Trituración','Fragmentar el sólido aumenta la superficie de contacto. Este paso modifica el tamaño de partícula y prepara el material para una extracción.','Sólido → fragmentos'],
      ['Infusión','El agua caliente contacta con el material. Al colar, se separan el sólido y el extracto acuoso.','Agua caliente → contacto → filtración'],
      ['Decocción','El material permanece junto al agua mientras se calienta. El tiempo y el calor cambian qué sustancias pasan al líquido.','Sólido + agua → calentamiento → filtración'],
      ['Maceración','El líquido permanece en contacto con el sólido sin calentamiento. La difusión y la afinidad por el líquido gobiernan la extracción.','Contacto prolongado → separación'],
      ['Destilación','El calentamiento produce vapor. El conducto lo dirige a la zona fría, donde se condensa. Allí comienza la recogida del destilado.','Calor → vapor → condensación → colector'],
      ['Separación de fases','El hidrolato es la fase acuosa aromática del destilado. Si se forma una fase oleosa separada, se puede recoger por separado. Su posición depende de la densidad.','Destilado → fase acuosa + fase oleosa']
    ];
    root.innerHTML = '<div class="botanical-study"><div><h3>Identificar antes de preparar</h3><p>Seis especies comparativas del dossier fitoquímico. El nombre moderno y la sustancia seleccionada no acreditan un remedio de Bulay en 970.</p><div class="object-switcher" id="plant-options"></div><div id="plant-read"></div><a href="https://www.ncbi.nlm.nih.gov/books/NBK621357/">Relato sobre la identificación de sustancias · § 13.36</a></div><div><h3>Del sólido al extracto</h3><div class="object-switcher" id="process-options"></div><div id="process-read"></div></div></div>';
    function options(container, values, show) {
      values.forEach((value,i) => {
        const button = document.createElement('button');
        button.type = 'button'; button.textContent = value[0];
        button.onclick = () => {
          [...container.children].forEach(item => item.setAttribute('aria-pressed',item === button));
          show(value,i);
        };
        container.append(button);
        if (!i) button.click();
      });
    }
    options(root.querySelector('#plant-options'), plants, ([name,latin,description,part]) => {
      const chemistry = fitoquimica970.find(plant => plant.especie === latin);
      const photos = {
        Laurel:['Laurus nobilis leaves.png','Hojas de laurel','Andrikkos · Dominio público'],
        Romero:['Salvia rosmarinus.jpg','Flores y hojas del romero','ZumaiaHE9 · CC BY-SA 4.0'],
        Ajo:['Garlic bulb.jpg','Bulbo de ajo','Jeremy Keith · CC BY 2.0'],
        Hierbabuena:['FreshMint.jpg','Hojas de hierbabuena','Jonathunder · CC BY-SA 3.0'],
        Cilantro:['Coriander Seed.jpg','Frutos de cilantro','OttawaAC · CC BY-SA 3.0'],
        Olivo:['Olive leaves and fruit.jpg','Hojas y frutos del olivo','Prahlad balaji · CC BY-SA 4.0']
      };
      root.querySelector('#plant-read').innerHTML = '<h4>' + name + ' · <i>' + latin + '</i></h4><p>' + description + '</p><p>Parte de interés comparativo: ' + part + '.</p><details><summary>Fitoquímica moderna</summary><p>' + chemistry.compuesto_ejemplo + ' · ' + chemistry.formula + ' · ' + chemistry.grupo + '.</p></details>' + window.atlasPhoto(...photos[name]);
    });
    options(root.querySelector('#process-options'), steps, ([name,description,sequence],i) => {
      const detail = i === 4 ? '<svg viewBox="0 0 540 190" role="img" aria-label="Montaje explicativo moderno: calor, recipiente, conducto, condensador y colector"><rect width="540" height="190" fill="#243745"/><path d="M63 81H153L141 146H78Z" fill="#89b2ba"/><path d="M76 78Q82 40 112 40Q142 40 150 78M112 40V26L368 58V102" stroke="#ebbd86" stroke-width="8" fill="none"/><rect x="250" y="39" width="114" height="33" rx="8" fill="#82c7d4" opacity=".8"/><path d="M341 110H395L410 148H326Z" fill="#80c7d1"/><path d="M97 170Q82 152 108 146Q129 159 113 170Z" fill="#ffaa54"/><g fill="#fff" font-size="17"><text x="20" y="172">Calor</text><text x="175" y="24">Vapor</text><text x="249" y="97">Zona fría</text><text x="421" y="143">Colector</text></g></svg>' : '';
      root.querySelector('#process-read').innerHTML = '<h4>' + name + '</h4><p class="process-line">' + sequence + '</p>' + detail + '<p>' + description + '</p><p>Explicación de los procesos. Las condiciones se adaptan al material y al objetivo.</p>';
    });
  });
})();
