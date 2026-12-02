(() => {
  const { layout, range, metric, out, val, setUpdate } = window.atlasLabTools;
  const root = document.getElementById('experiment');
  const formula = (label, model) => '<svg viewBox="0 0 760 240" role="img" aria-label="' + label + '"><rect width="760" height="240" fill="#192d28"/><path d="M56 172H704M56 72H704" stroke="#648178"/><text x="56" y="133" font-size="32" fill="#f3d9a5">' + model + '</text></svg>';
  const format = (number, places = 2) => number.toLocaleString('es-ES', { maximumFractionDigits: places, minimumFractionDigits: places });
  const register = window.addAtlasLab;

  register('balance', 'Agua y sedimentos', () => {
    layout(
      'El balance de una laguna',
      '¿Qué cambio de almacenamiento esperarías si aumenta la evaporación y las demás entradas se mantienen?',
      '<svg viewBox="0 0 760 360" role="img" aria-label="Sección idealizada de una laguna. El nivel varía con el balance calculado."><rect width="760" height="360" fill="#203932"/><path d="M0 95H100L220 280H530L660 95H760V360H0Z" fill="#a5845a"/><path id="lake-water" fill="#78bcc9"/><text x="40" y="55" font-size="24" fill="#f3d9a5">Cambio de almacenamiento</text><text x="280" y="320" font-size="22" fill="#161f1c">Cubeta modelo</text></svg>',
      range('rain', 'Precipitación', 0, 100, 5, 50) +
      range('inflowLake', 'Aportes netos', 0, 50, 5, 20) +
      range('evap', 'Evaporación', 0, 100, 5, 35) +
      range('lossLake', 'Otras pérdidas', 0, 50, 5, 15),
      metric('Balance mensual', 'waterBalance'),
      'ΔS = P + A − E − L. Los flujos se expresan como lámina equivalente en mm/mes sobre una superficie fija.',
      '<p>Zóñar conserva señales del balance de agua y de la química del lago en sus sedimentos. Los valores del ejercicio son didácticos. Un balance positivo da +20 mm con los valores iniciales.</p><p><a href="#sala/10">Volver a la sala de Zóñar</a></p>'
    );
    setUpdate(() => {
      ['rain','inflowLake','evap','lossLake'].forEach(id => out(id + 'o', val(id) + ' mm/mes'));
      const balance = val('rain') + val('inflowLake') - val('evap') - val('lossLake');
      out('waterBalance', balance + ' mm/mes');
      const level = 200 - balance * .5;
      const left = 100 + (level - 95) * 120 / 185;
      const right = 660 - (level - 95) * 130 / 185;
      document.getElementById('lake-water').setAttribute('d', 'M' + left + ' ' + level + 'H' + right + 'L530 280H220Z');
    });
  });

  register('pendiente', 'Pendiente y relieve', () => {
    layout(
      'El coste de subir',
      'Dos lugares a la misma distancia pueden exigir esfuerzos diferentes. Compara el efecto del desnivel.',
      formula('Energía potencial igual al producto de masa, gravedad y desnivel', 'E = m g Δz'),
      range('payload', 'Masa en ascenso', 20, 120, 5, 75) +
      range('distance', 'Distancia horizontal', 500, 3000, 100, 1000) +
      range('rise', 'Desnivel', 0, 400, 5, 80),
      metric('Pendiente media', 'slopeResult') + metric('Energía potencial', 'energyResult'),
      'La pendiente media es 100 Δz/d. Se calcula el aumento de energía potencial en un ascenso ideal.',
      '<p>La distancia recta y el desnivel ayudan a comparar emplazamientos. El tiempo de marcha requeriría conocer el perfil de la ruta y las condiciones del firme.</p><p><a href="#sala/11">Comparar los perfiles del proyecto</a></p>'
    );
    setUpdate(() => {
      out('payloado', val('payload') + ' kg');
      out('distanceo', val('distance') + ' m');
      out('riseo', val('rise') + ' m');
      out('slopeResult', format(100 * val('rise') / val('distance'), 1) + ' %');
      out('energyResult', format(val('payload') * 9.81 * val('rise') / 1000) + ' kJ');
    });
  });

  register('calor', 'Materiales y calor', () => {
    layout(
      'El calor a través de un muro',
      'Compara el efecto del espesor y de la diferencia de temperatura sobre la conducción térmica.',
      formula('Flujo térmico por unidad de superficie igual a conductividad por diferencia de temperatura dividido por espesor', 'q = k ΔT / e'),
      range('conductivity', 'Conductividad', .2, 2, .1, .6) +
      range('thermal', 'Diferencia de temperatura', 0, 30, 1, 15) +
      range('wall', 'Espesor', .1, 1, .1, .3),
      metric('Flujo térmico', 'heatFlux'),
      'Modelo en régimen estacionario y en una dimensión. Se supone un material homogéneo.',
      '<p>El espesor de un cerramiento modifica la conducción. Los materiales porosos o húmedos pueden tener respuestas distintas. Los parámetros seleccionados permiten comparar condiciones físicas.</p><p><a href="#sala/6">Volver a la sala de vida cotidiana</a></p>'
    );
    setUpdate(() => {
      out('conductivityo', format(val('conductivity'), 1) + ' W/(m·K)');
      out('thermalo', val('thermal') + ' K');
      out('wallo', format(val('wall'), 1) + ' m');
      out('heatFlux', format(val('conductivity') * val('thermal') / val('wall'), 1) + ' W/m²');
    });
  });

  register('reserva', 'Reserva del suelo', () => {
    layout(
      'Agua entre los granos del suelo',
      '¿Cuánto tiempo puede cubrir la reserva de agua una demanda dada si dejan de llegar aportes?',
      formula('Reserva disponible igual al contenido de agua utilizable por la profundidad', 'R = 1000 · Δθ · z'),
      range('usable', 'Fracción de agua disponible', 5, 25, 1, 15) +
      range('depth', 'Profundidad explorada por raíces', .1, 1.5, .1, .6) +
      range('demand', 'Demanda diaria', 1, 8, .5, 4),
      metric('Lámina disponible', 'soilWater') + metric('Duración teórica', 'soilDays'),
      'Se supone una reserva inicial completa, extracción uniforme y cero aportes. Una lámina de 1 mm equivale a 1 L por m².',
      '<p>La estructura del suelo y la profundidad de las raíces afectan al agua disponible. Compara los resultados con la discusión sobre secano y riego.</p><p><a href="#sala/5">Volver a la sala de agricultura</a></p>'
    );
    setUpdate(() => {
      const reserve = 10 * val('usable') * val('depth');
      out('usableo', val('usable') + ' % del volumen');
      out('deptho', format(val('depth'), 1) + ' m');
      out('demando', format(val('demand'), 1) + ' mm/día');
      out('soilWater', format(reserve, 1) + ' mm');
      out('soilDays', format(reserve / val('demand'), 1) + ' días');
    });
  });

  register('cal', 'Química de la cal', () => {
    layout(
      'De la caliza a la cal',
      '¿Qué parte de la masa original sale del horno en forma de dióxido de carbono?',
      '<img src="recursos/ciclo_cal.svg" alt="Ciclo de la cal: calcinación, hidratación y carbonatación">',
      range('limestone', 'Masa de carbonato cálcico puro', 1, 100, 1, 10),
      metric('Óxido de calcio', 'lime') + metric('Dióxido de carbono', 'carbon'),
      'CaCO₃ → CaO + CO₂. Cálculo estequiométrico con conversión completa. Masas molares en g/mol: 100,09, 56,08 y 44,01.',
      '<p>Después de cocer la caliza, el óxido puede hidratarse. La cal hidratada puede reaccionar con dióxido de carbono y formar de nuevo carbonato cálcico. Un mortero histórico contiene otros componentes y requiere análisis contextual.</p><p><a href="#sala/8">Volver a la sala de tecnología</a></p>'
    );
    setUpdate(() => {
      out('limestoneo', val('limestone') + ' kg');
      out('lime', format(val('limestone') * 56.08 / 100.09) + ' kg');
      out('carbon', format(val('limestone') * 44.01 / 100.09) + ' kg');
    });
  });

  function exercise(title, question, choices, expected, feedback, room, graphic = '') {
    root.innerHTML = '<div class="exercise"><h2>' + title + '</h2><p>' + question + '</p>' + graphic +
      '<form><label for="answer">Tu interpretación</label><select required id="answer"><option value="">Elige una respuesta</option>' +
      choices.map((choice, index) => '<option value="' + index + '">' + choice + '</option>').join('') +
      '</select> <button class="primary">Comprobar</button> <button type="reset">Restablecer</button></form><p id="feedback" aria-live="polite"></p><a href="#sala/' + room + '">Consultar la sala y sus fuentes</a></div>';
    const form = root.querySelector('form');
    form.onsubmit = event => {
      event.preventDefault();
      out('feedback', (val('answer') === expected ? 'Correcto. ' : 'Revisa la relación entre las evidencias. ') + feedback);
    };
    form.onreset = () => out('feedback', '');
  }

  register('estratos', 'Estratigrafía', () => exercise(
    'Un muro cortado por una zanja',
    'La zanja corta el muro y después se rellena. Reconstruye el orden de los hechos en este ejemplo de aula.',
    ['Relleno, zanja, muro', 'Muro, zanja, relleno', 'Zanja, muro, relleno'],
    1,
    'Un corte es posterior a la estructura que atraviesa. El relleno es posterior a la apertura de la zanja.',
    12,
    '<svg viewBox="0 0 560 220" width="560" role="img" aria-label="Sección esquemática de un muro cortado por una zanja, que contiene un relleno"><rect width="560" height="220" fill="#e2d1af"/><path d="M25 115H535V195H25Z" fill="#726354" stroke="#312d24"/><path d="M235 55L255 205H365L390 55Z" fill="#a67e48" stroke="#312d24" stroke-dasharray="4 4"/><text x="55" y="150" fill="white" font-size="22">Muro</text><text x="270" y="150" fill="#1e201a" font-size="20">Relleno</text><text x="280" y="44" font-size="20">Zanja</text></svg>'
  ));
  register('evidencias', 'Crítica de fuentes', () => exercise(
    '¿Qué permite afirmar una crónica?',
    'Una crónica menciona por separado a Poley, Baena y Cabra en una recepción de 974. ¿Cuál es la inferencia más ajustada?',
    ['La noticia acredita tres menciones diferenciadas en ese acto.', 'Describe las fronteras de 970.', 'Prueba que en 970 todas las localidades dependían de Cabra.'],
    0,
    'La mención informa de ese acto y esa fecha. Una jurisdicción y su delimitación requieren pruebas adicionales.',
    13
  ));
})();
