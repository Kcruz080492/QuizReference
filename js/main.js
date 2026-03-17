/* =============================================
     BANCO DE PREGUNTAS
     Estructura: { pregunta, opciones[], correcta (índice 0-3), feedback }
  ============================================= */
  const preguntas = [
    {
      pregunta: "¿Qué describe mejor una bibliografía en Word?",
      opciones: [
        "Un listado automático de todas las citas insertadas en el documento",
        "Un resumen organizado de los temas desarrollados",
        "Un índice estructurado por títulos y subtítulos",
        "Un conjunto de notas al pie agrupadas"
      ],
      correcta: 0,
      feedback: "La bibliografía en Word genera automáticamente la lista de todas las fuentes que insertaste como citas a lo largo del documento."
    },
    {
      pregunta: "¿En qué sección de Word se gestionan las citas y bibliografía?",
      opciones: [
        "Insertar",
        "Diseño",
        "Referencias",
        "Revisar"
      ],
      correcta: 2,
      feedback: "La pestaña 'Referencias' contiene todas las herramientas para insertar citas, administrar fuentes y generar la bibliografía."
    },
    {
      pregunta: "¿Cuál de los siguientes elementos es obligatorio en una referencia bibliográfica?",
      opciones: [
        "Número de página",
        "Autor",
        "Color del texto",
        "Tipo de fuente"
      ],
      correcta: 1,
      feedback: "El autor es el campo mínimo obligatorio en cualquier referencia, ya que identifica quién produjo el conocimiento citado."
    },
    {
      pregunta: "Si estás registrando un artículo científico, ¿qué tipo de fuente debes seleccionar?",
      opciones: [
        "Libro",
        "Documento de sitio web",
        "Artículo de revista",
        "Informe técnico"
      ],
      correcta: 2,
      feedback: "Los artículos publicados en revistas académicas o científicas corresponden al tipo 'Artículo de revista', que incluye campos como ISSN y número de volumen."
    },
    {
      pregunta: "¿Cuál es la función principal de 'Insertar cita'?",
      opciones: [
        "Agregar automáticamente una referencia al final del documento",
        "Vincular una fuente con una parte específica del texto",
        "Crear una bibliografía completa",
        "Insertar comentarios académicos"
      ],
      correcta: 1,
      feedback: "'Insertar cita' coloca una marca en el punto exacto del texto donde estás usando la información de esa fuente, siguiendo el estilo APA, MLA u otro seleccionado."
    },
    {
      pregunta: "¿Qué ocurre cuando registras una fuente en Word?",
      opciones: [
        "Solo se usa en ese documento",
        "Se guarda en el administrador de fuentes para reutilizarse",
        "Se convierte automáticamente en bibliografía",
        "Se elimina al cerrar el archivo"
      ],
      correcta: 1,
      feedback: "Word guarda las fuentes en una lista maestra del equipo, lo que te permite reutilizarlas en futuros documentos sin tener que volver a ingresarlas."
    },
    {
      pregunta: "¿Cuál es el momento adecuado para insertar la bibliografía?",
      opciones: [
        "Antes de redactar el documento",
        "Durante la inserción de citas",
        "Al finalizar el documento o cuando ya existen fuentes registradas",
        "Después de imprimir el documento"
      ],
      correcta: 2,
      feedback: "La bibliografía se inserta cuando ya tienes al menos una fuente registrada. Lo ideal es colocarla al final del documento, ya que Word la genera y actualiza automáticamente."
    },
    {
      pregunta: "¿Para qué sirve la opción 'Mostrar todos los campos bibliográficos'?",
      opciones: [
        "Reducir la cantidad de datos obligatorios",
        "Visualizar información avanzada para completar mejor la referencia",
        "Ocultar campos innecesarios",
        "Convertir la referencia a otro formato"
      ],
      correcta: 1,
      feedback: "Al activar esta opción, se muestran campos adicionales (como ISSN, DOI, URL) que permiten registrar la fuente con mayor precisión académica."
    },
    {
      pregunta: "¿Qué característica distingue a un artículo de revista en el gestor de Word?",
      opciones: [
        "Incluye editorial y ciudad",
        "Incluye ISSN, volumen o número de revista",
        "Solo requiere autor y título",
        "No permite URL"
      ],
      correcta: 1,
      feedback: "Los artículos de revista tienen campos específicos como ISSN (identificador de la revista), volumen y número del ejemplar, que los diferencian de libros u otras fuentes."
    },
    {
      pregunta: "¿Qué sucede si editas una fuente ya utilizada en el documento?",
      opciones: [
        "Solo cambia en el gestor",
        "Se actualiza en todas las citas y bibliografía automáticamente",
        "Se debe volver a insertar manualmente",
        "Se elimina la bibliografía"
      ],
      correcta: 1,
      feedback: "Word vincula las citas con las fuentes del gestor. Al editar una fuente, todas sus apariciones en el documento y la bibliografía se actualizan de forma automática."
    }
  ];

  /* =============================================
     ESTADO DEL JUEGO
  ============================================= */
  let indicePreguntaActual = 0; // Pregunta en pantalla (0-9)
  let puntaje              = 0; // Respuestas correctas
  let respondioActual      = false; // Evita responder dos veces

  /* =============================================
     REFERENCIAS AL DOM
  ============================================= */
  const pantallaInicio   = document.getElementById('pantallaInicio');
  const pantallaJuego    = document.getElementById('pantallaJuego');
  const pantallaFinal    = document.getElementById('pantallaFinal');

  const labelProgreso    = document.getElementById('labelProgreso');
  const labelPuntaje     = document.getElementById('labelPuntaje');
  const barraFill        = document.getElementById('barraFill');
  const numeroPregunta   = document.getElementById('numeroPregunta');
  const textoPregunta    = document.getElementById('textoPregunta');
  const contenedorOpciones = document.getElementById('contenedorOpciones');
  const feedbackEl       = document.getElementById('feedback');
  const feedbackIcono    = document.getElementById('feedbackIcono');
  const feedbackTitulo   = document.getElementById('feedbackTitulo');
  const feedbackDetalle  = document.getElementById('feedbackDetalle');
  const btnSiguiente     = document.getElementById('btnSiguiente');

  /* =============================================
     INICIAR JUEGO
  ============================================= */
  function iniciarJuego() {
    indicePreguntaActual = 0;
    puntaje              = 0;
    mostrarPantalla('juego');
    mostrarPregunta();
  }

  /* =============================================
     MOSTRAR PANTALLA
     pantalla: 'inicio' | 'juego' | 'final'
  ============================================= */
  function mostrarPantalla(pantalla) {
    pantallaInicio.classList.add('oculto');
    pantallaJuego.classList.add('oculto');
    pantallaFinal.classList.add('oculto');

    if (pantalla === 'inicio') pantallaInicio.classList.remove('oculto');
    if (pantalla === 'juego')  pantallaJuego.classList.remove('oculto');
    if (pantalla === 'final')  pantallaFinal.classList.remove('oculto');

    // Anima la tarjeta al cambiar pantalla
    const tarjeta = document.getElementById('tarjeta');
    tarjeta.style.animation = 'none';
    tarjeta.offsetHeight; // reflow para forzar reinicio
    tarjeta.style.animation = '';
  }

  /* =============================================
     MOSTRAR PREGUNTA ACTUAL
  ============================================= */
  function mostrarPregunta() {
    respondioActual = false;

    const datos     = preguntas[indicePreguntaActual];
    const numHumano = indicePreguntaActual + 1;
    const total     = preguntas.length;

    // Actualizar encabezados de progreso
    labelProgreso.textContent = `Pregunta ${numHumano} de ${total}`;
    labelPuntaje.textContent  = `⭐ ${puntaje} pts`;
    barraFill.style.width     = `${((numHumano - 1) / total) * 100}%`;
    numeroPregunta.textContent = `PREGUNTA ${numHumano}`;
    textoPregunta.textContent  = datos.pregunta;

    // Generar opciones
    contenedorOpciones.innerHTML = '';
    const letras = ['A', 'B', 'C', 'D'];

    datos.opciones.forEach((textoOpcion, indice) => {
      const div = document.createElement('div');
      div.className = 'opcion';
      div.setAttribute('role', 'button');
      div.setAttribute('tabindex', '0');
      div.innerHTML = `
        <span class="letra">${letras[indice]}</span>
        <span class="texto-opcion">${textoOpcion}</span>
      `;
      div.addEventListener('click', () => seleccionarRespuesta(indice));
      div.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') seleccionarRespuesta(indice);
      });
      contenedorOpciones.appendChild(div);
    });

    // Ocultar feedback y botón siguiente
    feedbackEl.classList.add('oculto');
    btnSiguiente.classList.add('oculto');
  }

  /* =============================================
     SELECCIONAR RESPUESTA
  ============================================= */
  function seleccionarRespuesta(indiceSeleccionado) {
    // Validación: no permite responder dos veces
    if (respondioActual) return;
    respondioActual = true;

    const datos       = preguntas[indicePreguntaActual];
    const esCorrecta  = (indiceSeleccionado === datos.correcta);
    const opciones    = contenedorOpciones.querySelectorAll('.opcion');

    if (esCorrecta) puntaje++;

    // Marcar visualmente cada opción
    opciones.forEach((opcionEl, i) => {
      opcionEl.classList.add('bloqueada');
      if (i === datos.correcta) {
        opcionEl.classList.add('correcta');
      } else if (i === indiceSeleccionado && !esCorrecta) {
        opcionEl.classList.add('incorrecta');
      } else {
        opcionEl.classList.add('atenuada');
      }
    });

    // Mostrar feedback pedagógico
    feedbackEl.classList.remove('oculto', 'correcto', 'incorrecto');
    if (esCorrecta) {
      feedbackEl.classList.add('correcto');
      feedbackIcono.textContent  = '✅';
      feedbackTitulo.textContent = '¡Correcto! Excelente razonamiento.';
    } else {
      feedbackEl.classList.add('incorrecto');
      feedbackIcono.textContent  = '❌';
      feedbackTitulo.textContent = 'Respuesta incorrecta. ¡Sigue intentando!';
    }
    feedbackDetalle.textContent = datos.feedback;

    // Actualizar puntaje en tiempo real
    labelPuntaje.textContent = `⭐ ${puntaje} pts`;

    // Mostrar botón siguiente o finalizar
    if (indicePreguntaActual < preguntas.length - 1) {
      btnSiguiente.classList.remove('oculto');
    } else {
      // Es la última pregunta: mostrar botón de finalizar
      btnSiguiente.textContent = '🏁 Ver resultados';
      btnSiguiente.classList.remove('oculto');
    }
  }

  /* =============================================
     SIGUIENTE PREGUNTA
  ============================================= */
  function siguientePregunta() {
    indicePreguntaActual++;

    if (indicePreguntaActual >= preguntas.length) {
      mostrarResultados();
    } else {
      btnSiguiente.textContent = 'Siguiente pregunta →'; // Restablecer texto
      mostrarPregunta();
    }
  }

  /* =============================================
     MOSTRAR RESULTADOS FINALES
  ============================================= */
  function mostrarResultados() {
    const total       = preguntas.length;
    const incorrectas = total - puntaje;
    const porcentaje  = Math.round((puntaje / total) * 100);

    // Ícono y título según resultado
    let icono, titulo, mensaje;

    if (porcentaje === 100) {
      icono   = '🏆';
      titulo  = '¡Perfección total!';
      mensaje = '¡Increíble! Obtuviste el puntaje máximo. Dominas perfectamente el manejo de referencias bibliográficas en Microsoft Word. ¡Sigue así!';
    } else if (porcentaje >= 80) {
      icono   = '🌟';
      titulo  = '¡Excelente trabajo!';
      mensaje = '¡Muy buen resultado! Tienes un sólido dominio del tema. Repasa los puntos donde cometiste errores y estarás listo/a para cualquier evaluación.';
    } else if (porcentaje >= 60) {
      icono   = '👍';
      titulo  = '¡Buen esfuerzo!';
      mensaje = 'Vas por buen camino. Refuerza los conceptos sobre inserción de citas y el administrador de fuentes. Un poco más de práctica y dominarás el tema.';
    } else if (porcentaje >= 40) {
      icono   = '💪';
      titulo  = '¡Sigue practicando!';
      mensaje = 'Aún hay espacio para mejorar. Revisa la pestaña "Referencias" en Word y practica el proceso completo de insertar citas y generar bibliografías.';
    } else {
      icono   = '📚';
      titulo  = '¡Hay que estudiar más!';
      mensaje = 'No te desanimes. Vuelve a revisar los materiales de clase sobre citas y bibliografías en Word, y luego intenta el desafío de nuevo. ¡Tú puedes!';
    }

    document.getElementById('resultadoIcono').textContent      = icono;
    document.getElementById('resultadoTitulo').textContent     = titulo;
    document.getElementById('puntajeFinal').textContent        = puntaje;
    document.getElementById('statCorrectas').textContent       = puntaje;
    document.getElementById('statIncorrectas').textContent     = incorrectas;
    document.getElementById('statPorcentaje').textContent      = porcentaje + '%';
    document.getElementById('mensajeMotivador').textContent    = mensaje;

    // Actualizar barra al 100%
    barraFill.style.width = '100%';
    labelProgreso.textContent = `Completado · ${total}/${total} preguntas`;
    labelPuntaje.textContent  = `⭐ ${puntaje} pts`;

    mostrarPantalla('final');
  }

  /* =============================================
     REINICIAR JUEGO (mantiene en pantalla de juego)
  ============================================= */
  function reiniciarJuego() {
    btnSiguiente.textContent = 'Siguiente pregunta →';
    iniciarJuego();
  }

  /* =============================================
     VOLVER A PANTALLA DE BIENVENIDA
  ============================================= */
  function verBienvenida() {
    mostrarPantalla('inicio');
  }