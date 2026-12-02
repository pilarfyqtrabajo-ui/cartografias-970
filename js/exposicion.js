const horizonte970 = {
  year: 970,
  dates: [
    [929, 'Antecedente', 'ʿAbd al-Raḥmān III proclama el califato de Córdoba. La capital se convierte en el centro de un poder que reorganiza el territorio de al-Andalus. Este cambio proporciona el marco político para interpretar la Campiña cuatro décadas después.'],
    [930, 'Antecedente', 'La reorganización de Bulay y sus alfoces ayuda a entender sus relaciones con Qabra. La documentación permite estudiar cambios en la dependencia territorial, pero no dibujar fronteras precisas para el año 970.'],
    [961, 'Antecedente', 'Comienza el reinado de al-Ḥakam II. El Calendario de Córdoba de 961 reúne observaciones estacionales y noticias sobre labores agrícolas. Es una fuente privilegiada para relacionar los ciclos naturales con la vida económica, sin atribuir automáticamente todas sus prácticas a cada pueblo de la Campiña.'],
    [970, 'Horizonte del museo', 'En pleno reinado de al-Ḥakam II, Córdoba y Madīnat al-Zahrāʾ son referentes del poder califal. El año 970 es el horizonte de comparación del atlas: reunimos testimonios próximos a esa fecha para estudiar paisaje, poblamiento, economía y conocimiento. No todas las fuentes describen ese año exacto.'],
    [974, 'Evidencia posterior', 'Una recepción califal menciona por separado a Poley, Baena y Cabra. Este testimonio posterior ayuda a estudiar sus relaciones con el poder central, pero no prueba por sí solo sus límites ni su organización exacta cuatro años antes.']
  ]
};
function loadAtlasScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
}
document.addEventListener('DOMContentLoaded', () => {
  const dates = document.getElementById('timeline-dates');
  if (!dates) return;
  const detail = document.getElementById('timeline-detail');
  const milestones = {
    929: ['El nacimiento del Califato', '2'],
    930: ['Bulay y Qabra', '2'],
    961: ['El calendario y el nuevo reinado', '5'],
    970: ['La Campiña califal', '3'],
    974: ['Un testimonio posterior', '2']
  };
  for (const [year, role, text] of horizonte970.dates) {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = '<span class="date-role">' + role + '</span><strong>' + year + '</strong><span class="date-title">' + milestones[year][0] + '</span>';
    if (year === horizonte970.year) button.className = 'horizon';
    button.onclick = () => {
      detail.textContent = text;
      const roomLink = document.getElementById('timeline-room');
      if (roomLink) roomLink.href = '#sala/' + milestones[year][1];
      for (const item of dates.children) item.setAttribute('aria-pressed', item === button);
    };
    dates.append(button);
    if (year === horizonte970.year) button.click();
  }
});
