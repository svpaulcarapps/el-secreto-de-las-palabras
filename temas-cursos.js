// Temas de Lengua Castellana y Literatura: 3.º (unidades 5-9) y 4.º de Primaria.
// Siguen las unidades y los objetivos de Edelvives Digital Plus (FanFest). Cada tema es una sección.
// Formato de cada reto: [texto, pregunta, respuesta correcta, [distractores], explicación]
const languageExtras = {icons: {}, descriptions: {}, routes: {}, units: {}}
const languageTopic = (course, number, title, description, theory, games) => {
  const activities = {'Teoría': []}
  let index = 0
  for (const [name, [summary, rows]] of Object.entries(games)) {
    languageExtras.icons[name] ??= [3, 4, 5, 6, 7, 8][(number + index) % 6]
    languageExtras.descriptions[name] ??= summary
    languageExtras.routes[name] ??= 'lengua-' + course + '-' + number + '-' + (index + 1)
    activities[name] = rows.map(([text, question, answer, wrong, explanation]) => [text, question, [answer, ...wrong], explanation])
    index++
  }
  ;(languageExtras.units[course] ??= []).push({title: number + '. ' + title, description, theory, activities})
}

// ---------- 3.º de Primaria (unidades 5 a 9) ----------
languageTopic(3, 5, 'Animales en portada', 'La noticia · El verbo · Los conectores y, e, ni, pero, aunque.', [
  ['La noticia', 'Cuenta un hecho real y reciente. Tiene titular, entradilla y cuerpo, y responde a qué, quién, cuándo, dónde, cómo y por qué.'],
  ['El verbo', 'Expresa acciones, estados o procesos: corre, está, crece. Cambia según la persona y el tiempo: ayer comí, hoy como, mañana comeré.'],
  ['Conectores', 'Unen ideas: y (suma), e (delante de i: padre e hijo), ni (suma en negativo), pero y aunque (oposición).']
], {
  'Lee la noticia': ['Comprende una noticia.', [
    ['«Una tortuga boba pone sus huevos en la playa de Calblanque. Ayer, voluntarios protegieron el nido.»', '¿Qué parte es «Una tortuga boba pone sus huevos en la playa de Calblanque»?', 'El titular', ['La entradilla', 'El final'], 'El titular resume la noticia.'],
    ['«Una tortuga boba pone sus huevos en la playa de Calblanque. Ayer, voluntarios protegieron el nido.»', '¿Dónde ocurrió?', 'En la playa de Calblanque', ['En un zoo', 'En un río'], 'Responde a la pregunta ¿dónde?'],
    ['«Una tortuga boba pone sus huevos en la playa de Calblanque. Ayer, voluntarios protegieron el nido.»', '¿Cuándo protegieron el nido?', 'Ayer', ['Mañana', 'Hace un año'], 'Responde a la pregunta ¿cuándo?'],
    ['¿Qué cuenta una noticia?', 'Elige la respuesta.', 'Un hecho real y reciente', ['Un cuento inventado', 'Una receta'], 'Las noticias informan.'],
    ['¿Dónde se publican las noticias?', 'Elige la respuesta.', 'En periódicos, radio, televisión e internet', ['Solo en cuentos', 'En recetas'], 'Medios de comunicación.'],
    ['Persona que escribe noticias', '¿Cómo se llama?', 'Periodista', ['Poeta', 'Cocinero'], 'Trabaja en los medios de comunicación.']
  ]],
  'Busca el verbo': ['Identifica verbos y su tiempo.', [
    ['El delfín salta sobre las olas.', '¿Cuál es el verbo?', 'salta', ['delfín', 'olas'], 'Salta expresa una acción.'],
    ['Mañana visitaremos el acuario.', '¿En qué tiempo está el verbo?', 'Futuro', ['Pasado', 'Presente'], 'Mañana indica futuro.'],
    ['Ayer llovió mucho.', '¿En qué tiempo está el verbo?', 'Pasado', ['Presente', 'Futuro'], 'Ayer indica pasado.'],
    ['Los gatos duermen al sol.', '¿Cuál es el verbo?', 'duermen', ['gatos', 'sol'], 'Duermen es la acción.'],
    ['¿Qué palabra es un verbo?', 'Elige la respuesta.', 'Cantar', ['Canción', 'Cantante'], 'Cantar es el infinitivo.'],
    ['Los verbos en infinitivo terminan en…', 'Elige la respuesta.', '-ar, -er, -ir', ['-ción, -dad, -ez', '-ito, -ita'], 'Saltar, comer, vivir.']
  ]],
  'Conectores': ['Une las ideas con el conector adecuado.', [
    ['El perro ___ el gato juegan juntos.', 'Elige el conector.', 'y', ['e', 'ni'], 'Y une ideas que se suman.'],
    ['Madre ___ hija pasean.', 'Elige el conector.', 'e', ['y', 'pero'], 'Delante de palabras que empiezan por i, usamos e.'],
    ['No tengo lápiz ___ goma.', 'Elige el conector.', 'ni', ['y', 'e'], 'Ni une ideas negativas.'],
    ['Quería salir, ___ estaba lloviendo.', 'Elige el conector.', 'pero', ['y', 'ni'], 'Pero expresa oposición.'],
    ['Fue al colegio ___ estaba resfriado.', 'Elige el conector.', 'aunque', ['e', 'ni'], 'Aunque expresa una dificultad que no impide la acción.'],
    ['Ana ___ Inés cantan en el coro.', 'Elige el conector.', 'e', ['y', 'ni'], 'Inés empieza por i: Ana e Inés.']
  ]]
})
languageTopic(3, 6, 'Érase una vez…', 'El cuento y la fábula · Partes de la narración · Personajes · Los adverbios.', [
  ['La narración', 'Tiene planteamiento (inicio), nudo (problema) y desenlace (final).'],
  ['Personajes', 'Los principales son los protagonistas; los secundarios ayudan o aparecen menos.'],
  ['La fábula', 'Es un relato breve, normalmente con animales que hablan, que termina con una enseñanza: la moraleja.'],
  ['Adverbios', 'Indican lugar (aquí, lejos), tiempo (hoy, pronto), modo (bien, despacio), cantidad (mucho, poco), afirmación (sí) y negación (no).']
], {
  'Partes del cuento': ['Planteamiento, nudo y desenlace.', [
    ['«Había una vez una niña que vivía junto al bosque.»', '¿Qué parte es?', 'Planteamiento', ['Nudo', 'Desenlace'], 'Presenta personajes y lugar.'],
    ['«De repente, un lobo apareció en el camino.»', '¿Qué parte es?', 'Nudo', ['Planteamiento', 'Desenlace'], 'Surge el problema.'],
    ['«Y vivieron felices para siempre.»', '¿Qué parte es?', 'Desenlace', ['Nudo', 'Planteamiento'], 'Se resuelve la historia.'],
    ['En Caperucita Roja, ¿quién es la protagonista?', 'Elige la respuesta.', 'Caperucita', ['El cazador', 'La abuela'], 'Es el personaje principal.'],
    ['El cazador de Caperucita Roja es un personaje…', 'Elige la respuesta.', 'Secundario', ['Principal', 'Narrador'], 'Aparece menos.'],
    ['«Érase una vez…» suele aparecer en…', 'Elige la respuesta.', 'El inicio de un cuento', ['El final de una noticia', 'Una receta'], 'Fórmula de inicio.']
  ]],
  'La fábula': ['Reconoce fábulas y moralejas.', [
    ['La cigarra canta todo el verano y la hormiga guarda comida para el invierno.', '¿Cuál es la moraleja?', 'Hay que ser previsor', ['Cantar es malo', 'Las hormigas son tristes'], 'Fábula de la cigarra y la hormiga.'],
    ['La liebre se burla de la tortuga, se duerme y pierde la carrera.', '¿Cuál es la moraleja?', 'La constancia vence a la presunción', ['Correr es aburrido', 'Las tortugas vuelan'], 'Fábula de la liebre y la tortuga.'],
    ['¿Qué es la moraleja?', 'Elige la respuesta.', 'La enseñanza de la fábula', ['El título', 'El primer personaje'], 'Suele ir al final.'],
    ['¿Quiénes suelen ser los personajes de las fábulas?', 'Elige la respuesta.', 'Animales que hablan', ['Robots', 'Solo reyes'], 'Representan virtudes y defectos.'],
    ['El pastor que gritaba «¡que viene el lobo!» sin ser verdad', '¿Qué enseña?', 'Al mentiroso nadie le cree', ['Los lobos son buenos', 'Gritar es divertido'], 'Fábula del pastorcillo mentiroso.'],
    ['Esopo y Samaniego escribieron…', 'Elige la respuesta.', 'Fábulas', ['Noticias', 'Recetas'], 'Grandes fabulistas.']
  ]],
  'Adverbios': ['Identifica la clase de adverbio.', [
    ['Mi abuela vive lejos.', '¿Qué tipo de adverbio es «lejos»?', 'De lugar', ['De tiempo', 'De modo'], 'Indica dónde.'],
    ['Llegaremos pronto.', '¿Qué tipo de adverbio es «pronto»?', 'De tiempo', ['De lugar', 'De cantidad'], 'Indica cuándo.'],
    ['Escribe despacio.', '¿Qué tipo de adverbio es «despacio»?', 'De modo', ['De lugar', 'De negación'], 'Indica cómo.'],
    ['Come mucho.', '¿Qué tipo de adverbio es «mucho»?', 'De cantidad', ['De modo', 'De tiempo'], 'Indica cuánto.'],
    ['No quiero sopa.', '¿Qué tipo de adverbio es «no»?', 'De negación', ['De afirmación', 'De lugar'], 'Niega.'],
    ['¿Qué palabra es un adverbio de tiempo?', 'Elige la respuesta.', 'Hoy', ['Aquí', 'Bien'], 'Hoy indica cuándo.']
  ]]
})
languageTopic(3, 7, 'Cucharadas de letras', 'La receta · Las abreviaturas · Los determinantes.', [
  ['La receta', 'Texto instructivo con título, ingredientes y pasos ordenados. Los verbos suelen ir en imperativo o infinitivo: corta, mezclar.'],
  ['Abreviaturas', 'Formas cortas de escribir palabras: g (gramos), kg (kilogramos), l (litros), cda. (cucharada), uds. (unidades), Sr. (señor), Dra. (doctora).'],
  ['Determinantes', 'Acompañan al nombre: artículos (el, la, un, una), demostrativos (este, ese, aquel), posesivos (mi, tu, su) y numerales (dos, tres).']
], {
  'Paso a paso': ['Comprende una receta.', [
    ['Receta de batido: 1. Pela el plátano. 2. Añade leche. 3. Tritura todo.', '¿Qué haces primero?', 'Pelar el plátano', ['Triturar', 'Añadir leche'], 'Los pasos van en orden.'],
    ['¿Qué parte de la receta dice lo que necesitas?', 'Elige la respuesta.', 'Los ingredientes', ['El título', 'El final'], 'Se enumeran al principio.'],
    ['¿Para qué sirve una receta?', 'Elige la respuesta.', 'Para explicar cómo preparar un plato', ['Para contar un cuento', 'Para dar una noticia'], 'Es un texto instructivo.'],
    ['«Corta el tomate.» ¿Cómo está el verbo?', 'Elige la respuesta.', 'En imperativo, da una orden', ['En pasado', 'En futuro'], 'Las instrucciones usan órdenes.'],
    ['¿Qué palabra ordena los pasos?', 'Elige la respuesta.', 'Primero', ['Pero', 'Aunque'], 'Primero, después, finalmente.'],
    ['El caldero del Mar Menor lleva arroz y pescado.', '¿Qué son el arroz y el pescado?', 'Ingredientes', ['Utensilios', 'Pasos'], 'Lo que se cocina.']
  ]],
  'Abreviaturas': ['Relaciona cada abreviatura con su palabra.', [
    ['g', '¿Qué significa?', 'Gramos', ['Grande', 'Gotas'], 'Unidad de masa.'],
    ['kg', '¿Qué significa?', 'Kilogramos', ['Kilómetros', 'Kilos de grasa'], 'Mil gramos.'],
    ['l', '¿Qué significa?', 'Litros', ['Lentejas', 'Limones'], 'Unidad de capacidad.'],
    ['cda.', '¿Qué significa?', 'Cucharada', ['Cuchara de agua', 'Cocida'], 'Medida casera.'],
    ['Sr.', '¿Qué significa?', 'Señor', ['Sur', 'Señora'], 'Señora es Sra.'],
    ['Dra.', '¿Qué significa?', 'Doctora', ['Directora', 'Durante'], 'Tratamiento de cortesía.']
  ]],
  'Determinantes': ['Clasifica los determinantes.', [
    ['«La sartén»', '¿Qué tipo de determinante es «la»?', 'Artículo', ['Posesivo', 'Numeral'], 'El, la, los, las, un, una…'],
    ['«Esta cuchara»', '¿Qué tipo de determinante es «esta»?', 'Demostrativo', ['Artículo', 'Posesivo'], 'Indica cercanía.'],
    ['«Mi delantal»', '¿Qué tipo de determinante es «mi»?', 'Posesivo', ['Demostrativo', 'Numeral'], 'Indica a quién pertenece.'],
    ['«Tres huevos»', '¿Qué tipo de determinante es «tres»?', 'Numeral', ['Artículo', 'Demostrativo'], 'Indica cantidad exacta.'],
    ['«Aquel horno»', '¿Qué indica «aquel»?', 'Lejanía', ['Cercanía', 'Posesión'], 'Este (cerca), ese (medio), aquel (lejos).'],
    ['¿Qué palabra es un determinante?', 'Elige la respuesta.', 'Unos', ['Comer', 'Rápido'], 'Unos es un artículo indeterminado.']
  ]]
})
languageTopic(3, 8, 'Verde se escribe con erre', 'El folleto · Los prefijos · Texto, enunciado y oración.', [
  ['El folleto', 'Texto breve con imágenes que informa o convence (por ejemplo, para reciclar). Usa títulos llamativos y frases cortas.'],
  ['Prefijos', 'Partículas que se colocan delante de una palabra y cambian su significado: re- (repetir: reciclar, releer), des- (lo contrario: deshacer), in-/im- (no: imposible), pre- (antes: prever).'],
  ['Texto, enunciado y oración', 'El texto está formado por enunciados. Un enunciado es un mensaje con sentido completo. La oración es el enunciado que tiene verbo.']
], {
  'Prefijos': ['Descubre el significado de los prefijos.', [
    ['Reciclar, releer, rehacer', '¿Qué significa el prefijo re-?', 'Volver a hacer', ['Lo contrario', 'Antes'], 'Repetición.'],
    ['Deshacer, desatar, desordenar', '¿Qué significa des-?', 'Lo contrario', ['Volver a hacer', 'Muy grande'], 'Indica lo opuesto.'],
    ['Imposible, inútil', '¿Qué significan im-/in-?', 'No', ['Mucho', 'Después'], 'Negación.'],
    ['Prever, prehistoria', '¿Qué significa pre-?', 'Antes', ['Después', 'Contrario'], 'Anterioridad.'],
    ['¿Qué palabra tiene prefijo?', 'Elige la respuesta.', 'Desconectar', ['Mesa', 'Árbol'], 'Des- + conectar.'],
    ['Lo contrario de «ordenado» con prefijo', '¿Cuál es?', 'Desordenado', ['Reordenado', 'Preordenado'], 'Des- indica lo contrario.']
  ]],
  '¿Es una oración?': ['Distingue enunciados y oraciones.', [
    ['¡Hola!', '¿Es una oración?', 'No, es un enunciado sin verbo', ['Sí, tiene verbo', 'No es un enunciado'], 'Tiene sentido, pero no lleva verbo.'],
    ['Reciclamos el papel.', '¿Es una oración?', 'Sí, tiene verbo', ['No, no tiene verbo', 'Es un texto'], 'Reciclamos es el verbo.'],
    ['¡Qué calor!', '¿Es una oración?', 'No, no tiene verbo', ['Sí', 'Es un párrafo'], 'Enunciado sin verbo.'],
    ['¿Qué forma un texto?', 'Elige la respuesta.', 'Varios enunciados relacionados', ['Una sola letra', 'Una palabra suelta'], 'Los enunciados se agrupan en párrafos.'],
    ['Las oraciones empiezan con…', 'Elige la respuesta.', 'Mayúscula', ['Coma', 'Minúscula siempre'], 'Y terminan con punto.'],
    ['Usa el contenedor amarillo.', '¿Cuál es el verbo?', 'usa', ['contenedor', 'amarillo'], 'Usa es la acción.']
  ]],
  'Folleto verde': ['Comprende un folleto informativo.', [
    ['«¡Dale otra vida! Recicla tus envases en el contenedor amarillo.»', '¿Qué pretende el folleto?', 'Convencer para reciclar', ['Contar un cuento', 'Vender coches'], 'Los folletos informan o convencen.'],
    ['¿Qué suele llevar un folleto?', 'Elige la respuesta.', 'Imágenes y frases cortas', ['Capítulos largos', 'Solo números'], 'Para captar la atención.'],
    ['«¡Dale otra vida!» es…', 'Elige la respuesta.', 'Un eslogan', ['Una receta', 'Una moraleja'], 'Frase corta y llamativa.'],
    ['¿Dónde podrías encontrar un folleto?', 'Elige la respuesta.', 'En el ayuntamiento o en una oficina de turismo', ['Dentro de una nevera', 'En un cuento'], 'Se reparten para informar.'],
    ['Un folleto sobre el reciclaje informa de…', 'Elige la respuesta.', 'Qué va en cada contenedor', ['La vida de un pirata', 'Las tablas de multiplicar'], 'Información práctica.'],
    ['¿Qué palabra no lleva el prefijo re-?', 'Elige la respuesta.', 'Regla', ['Reciclar', 'Reutilizar'], 'En regla, «re» no es un prefijo.']
  ]]
})
languageTopic(3, 9, 'Ensayo general', 'El teatro · Raya de diálogo y acotaciones · Sujeto y predicado.', [
  ['El teatro', 'Texto escrito para ser representado. Se divide en actos y escenas. Los personajes hablan en diálogo.'],
  ['Acotaciones', 'Indicaciones entre paréntesis sobre lo que hacen los personajes o cómo es el escenario: (Entra Ana, enfadada).'],
  ['Raya de diálogo', 'En los cuentos, la raya (—) indica que habla un personaje: —¡Vamos al parque! —dijo Leo.'],
  ['Sujeto y predicado', 'El sujeto dice de quién se habla; el predicado, lo que se dice del sujeto. Los niños (sujeto) ensayan la obra (predicado).']
], {
  'Sujeto y predicado': ['Identifica sujeto y predicado.', [
    ['Los actores ensayan la obra.', '¿Cuál es el sujeto?', 'Los actores', ['ensayan la obra', 'la obra'], 'De quién se habla.'],
    ['Lucía lleva un disfraz de pirata.', '¿Cuál es el predicado?', 'lleva un disfraz de pirata', ['Lucía', 'un disfraz'], 'Lo que se dice de Lucía.'],
    ['El público aplaude.', '¿Cuál es el sujeto?', 'El público', ['aplaude', 'El'], 'Quien realiza la acción.'],
    ['El telón se abre despacio.', '¿Cuál es el verbo del predicado?', 'se abre', ['telón', 'despacio'], 'El verbo es el núcleo del predicado.'],
    ['Mis amigos y yo preparamos el decorado.', '¿Cuál es el sujeto?', 'Mis amigos y yo', ['preparamos el decorado', 'el decorado'], 'Un sujeto puede tener varios nombres.'],
    ['El núcleo del sujeto suele ser…', 'Elige la respuesta.', 'Un nombre', ['Un verbo', 'Un adverbio'], 'Y el núcleo del predicado, un verbo.']
  ]],
  'Sobre el escenario': ['Elementos del texto teatral.', [
    ['(Ana entra corriendo y se sienta.)', '¿Qué es este texto entre paréntesis?', 'Una acotación', ['Un diálogo', 'Un título'], 'Indica lo que hacen los personajes.'],
    ['¿Cómo se dividen las obras de teatro?', 'Elige la respuesta.', 'En actos y escenas', ['En capítulos', 'En estrofas'], 'Actos y escenas.'],
    ['Cuando un personaje habla solo en voz alta', '¿Cómo se llama?', 'Monólogo', ['Diálogo', 'Acotación'], 'Mono = uno.'],
    ['Cuando dos o más personajes conversan', '¿Cómo se llama?', 'Diálogo', ['Monólogo', 'Narración'], 'Conversación.'],
    ['El lenguaje corporal en el teatro…', 'Elige la respuesta.', 'Ayuda a expresar emociones', ['No sirve para nada', 'Está prohibido'], 'Gestos y movimientos comunican.'],
    ['La tela que se abre al empezar la función', '¿Cómo se llama?', 'Telón', ['Decorado', 'Butaca'], 'Se cierra al final.']
  ]],
  'La raya de diálogo': ['Puntúa los diálogos.', [
    ['¿Qué signo introduce lo que dice un personaje en un cuento?', 'Elige la respuesta.', 'La raya (—)', ['El punto y coma', 'El paréntesis'], 'También se llama guion largo.'],
    ['Elige el diálogo bien escrito.', '', '—Tengo frío —dijo Pablo.', ['Tengo frío dijo Pablo.', '-Tengo frío dijo- Pablo.'], 'La raya abre la intervención y separa al narrador.'],
    ['—¡Corre! —gritó Marta.', '¿Quién habla?', 'Marta', ['El narrador', 'Nadie'], 'El narrador nos dice quién lo dice.'],
    ['En un texto teatral, delante de lo que dice cada personaje se escribe…', 'Elige la respuesta.', 'Su nombre', ['Una raya siempre', 'Un número'], 'ANA: —Hola.'],
    ['«Dijo», «preguntó», «gritó» son verbos…', 'Elige la respuesta.', 'De lengua o dicción', ['De movimiento', 'De estado'], 'Introducen lo que dicen los personajes.'],
    ['En las acotaciones el verbo suele ir en…', 'Elige la respuesta.', 'Presente', ['Futuro', 'Pasado'], '(Entra Luis y saluda.)']
  ]]
})

// ---------- 4.º de Primaria ----------
languageTopic(4, 1, 'Un lugar en el mundo', 'La descripción de lugares y objetos · Campos semánticos · Conectores espaciales · El adverbio · La coma en las enumeraciones.', [
  ['La descripción', 'Explica cómo es un lugar, objeto o persona: forma, tamaño, color, sensaciones. Se ordena de lo general a lo particular.'],
  ['Conectores espaciales y temporales', 'Espaciales: a la derecha, al fondo, delante, encima. Temporales: primero, después, luego, al final.'],
  ['La coma en las enumeraciones', 'Separa los elementos de una lista, salvo los dos últimos si van unidos por y, e, o, ni: compré pan, leche, huevos y fruta.'],
  ['Campo semántico', 'Palabras relacionadas por su significado: playa, arena, ola, toalla.']
], {
  'Describe el lugar': ['Conectores espaciales y descripción.', [
    ['«___ de la habitación hay una ventana grande.»', 'Elige el conector espacial.', 'Al fondo', ['Después', 'Pero'], 'Indica dónde.'],
    ['«___ entramos en el museo y ___ vimos los cuadros.»', 'Elige los conectores.', 'Primero… después', ['Encima… debajo', 'Pero… aunque'], 'Conectores temporales.'],
    ['Al describir un lugar conviene ir…', 'Elige la respuesta.', 'De lo general a lo particular', ['Al azar', 'Solo con verbos'], 'Orden en la descripción.'],
    ['¿Qué palabras ayudan más a describir?', 'Elige la respuesta.', 'Los adjetivos', ['Las preposiciones', 'Los números'], 'Precisan cómo es algo.'],
    ['«Huele a sal y se oyen las olas.»', '¿Qué sentidos aparecen?', 'Olfato y oído', ['Vista y gusto', 'Tacto y vista'], 'Las descripciones usan los sentidos.'],
    ['Playa, arena, ola, toalla', '¿Qué forman?', 'Un campo semántico', ['Una familia de palabras', 'Una oración'], 'Palabras relacionadas por su significado.']
  ]],
  'El adverbio': ['Identifica los adverbios.', [
    ['El faro está allí.', '¿Qué tipo de adverbio es «allí»?', 'De lugar', ['De tiempo', 'De modo'], 'Indica dónde.'],
    ['Siempre paseo por el puerto.', '¿Qué tipo de adverbio es «siempre»?', 'De tiempo', ['De lugar', 'De cantidad'], 'Indica cuándo.'],
    ['Habla bastante.', '¿Qué tipo de adverbio es «bastante»?', 'De cantidad', ['De modo', 'De duda'], 'Indica cuánto.'],
    ['Quizá llueva mañana.', '¿Qué tipo de adverbio es «quizá»?', 'De duda', ['De afirmación', 'De lugar'], 'Expresa duda.'],
    ['Trabaja cuidadosamente.', '¿Qué tipo de adverbio es «cuidadosamente»?', 'De modo', ['De tiempo', 'De cantidad'], 'Los acabados en -mente suelen ser de modo.'],
    ['Los adverbios son palabras…', 'Elige la respuesta.', 'Invariables', ['Que cambian de género', 'Que siempre van en plural'], 'No cambian de forma.']
  ]],
  'Coma en la lista': ['Puntúa las enumeraciones.', [
    ['Elige la frase bien escrita.', '', 'Llevo toalla, gafas, crema y gorra.', ['Llevo toalla gafas crema y gorra.', 'Llevo toalla, gafas, crema, y gorra.'], 'No se pone coma antes de y en una enumeración simple.'],
    ['Elige la frase bien escrita.', '', 'Visitamos Murcia, Lorca, Cartagena y Águilas.', ['Visitamos Murcia Lorca, Cartagena, y Águilas.', 'Visitamos, Murcia, Lorca, Cartagena y Águilas.'], 'Comas entre elementos.'],
    ['¿Para qué sirve la coma en una enumeración?', 'Elige la respuesta.', 'Para separar los elementos de la lista', ['Para terminar la oración', 'Para hacer preguntas'], 'Separa elementos.'],
    ['Elige la frase bien escrita.', '', 'No quiero sopa, ni puré ni verdura.', ['No quiero sopa ni, puré ni verdura.', 'No quiero, sopa ni puré, ni verdura.'], 'Tras la primera, la coma separa elementos; no antes de ni final.'],
    ['¿Qué signo cierra una oración enunciativa?', 'Elige la respuesta.', 'El punto', ['La coma', 'El guion'], 'Punto final.'],
    ['La entonación al final de una pregunta suele ser…', 'Elige la respuesta.', 'Ascendente', ['Descendente', 'Siempre igual'], 'La voz sube al preguntar.']
  ]]
})
languageTopic(4, 2, 'Un suceso muy curioso', 'La noticia oral y escrita · Nombres y determinantes · Clases de punto.', [
  ['La noticia', 'Titular, entradilla y cuerpo. Responde a las 6 preguntas: qué, quién, cuándo, dónde, cómo y por qué. En la noticia oral importan la postura y la expresión.'],
  ['El nombre', 'Común o propio, individual o colectivo, concreto o abstracto. Tiene género y número.'],
  ['Determinantes', 'Artículos, demostrativos, posesivos, numerales, indefinidos (algún, varios) e interrogativos (¿qué?, ¿cuántos?).'],
  ['El punto', 'Punto y seguido (separa oraciones del mismo párrafo), punto y aparte (cambia de párrafo) y punto final (termina el texto).']
], {
  'Estructura de la noticia': ['Partes y preguntas de la noticia.', [
    ['Frase breve y llamativa en letra grande', '¿Qué parte es?', 'El titular', ['La entradilla', 'El cuerpo'], 'Resume la noticia.'],
    ['Primer párrafo que resume lo más importante', '¿Qué parte es?', 'La entradilla', ['El titular', 'El pie de foto'], 'Responde a las preguntas básicas.'],
    ['Desarrolla todos los detalles', '¿Qué parte es?', 'El cuerpo', ['El titular', 'La entradilla'], 'Ofrece la información completa.'],
    ['«El pasado lunes…» responde a la pregunta…', 'Elige la respuesta.', '¿Cuándo?', ['¿Dónde?', '¿Quién?'], 'Indica el tiempo.'],
    ['En una noticia oral es importante…', 'Elige la respuesta.', 'Hablar claro, mirar al público y cuidar la postura', ['Hablar muy rápido', 'Darse la vuelta'], 'Comunicación no verbal.'],
    ['¿Qué texto es una noticia?', 'Elige la respuesta.', '«Un delfín visita el puerto de Cartagena»', ['«Había una vez un dragón»', '«Ingredientes: dos huevos»'], 'Hecho real y reciente.']
  ]],
  'Nombres y determinantes': ['Clasifica nombres y determinantes.', [
    ['Cartagena', '¿Qué tipo de nombre es?', 'Propio', ['Común', 'Colectivo'], 'Nombra un lugar concreto y va con mayúscula.'],
    ['Alegría', '¿Qué tipo de nombre es?', 'Abstracto', ['Concreto', 'Propio'], 'No se puede ver ni tocar.'],
    ['Enjambre', '¿Qué tipo de nombre es?', 'Colectivo', ['Individual', 'Propio'], 'Conjunto de abejas.'],
    ['«Algunos vecinos»', '¿Qué tipo de determinante es «algunos»?', 'Indefinido', ['Numeral', 'Posesivo'], 'Cantidad imprecisa.'],
    ['«¿Cuántos testigos?»', '¿Qué tipo de determinante es «cuántos»?', 'Interrogativo', ['Demostrativo', 'Artículo'], 'Pregunta.'],
    ['«Nuestro barrio»', '¿Qué tipo de determinante es «nuestro»?', 'Posesivo', ['Indefinido', 'Numeral'], 'Indica posesión.']
  ]],
  'Clases de punto': ['Usa cada punto correctamente.', [
    ['Separa oraciones dentro del mismo párrafo', '¿Qué punto es?', 'Punto y seguido', ['Punto y aparte', 'Punto final'], 'Se sigue en la misma línea.'],
    ['Termina un párrafo y empieza otro', '¿Qué punto es?', 'Punto y aparte', ['Punto y seguido', 'Punto final'], 'Cambia de idea.'],
    ['Termina el texto', '¿Qué punto es?', 'Punto final', ['Punto y seguido', 'Punto y aparte'], 'Cierra todo el escrito.'],
    ['Después de punto se escribe…', 'Elige la respuesta.', 'Mayúscula', ['Minúscula', 'Coma'], 'Siempre mayúscula.'],
    ['Elige el texto bien puntuado.', '', 'Llovía mucho. Las calles se inundaron.', ['Llovía mucho las calles. se inundaron', 'Llovía mucho, Las calles se inundaron.'], 'Punto y seguido entre las dos oraciones.'],
    ['Las abreviaturas como «Sr.» llevan…', 'Elige la respuesta.', 'Punto abreviativo', ['Punto final', 'Coma'], 'Otro uso del punto.']
  ]]
})
languageTopic(4, 3, 'Palabras vestidas de fiesta', 'La poesía: versos, estrofas, rima y recursos literarios · El adjetivo y sus grados · Reglas de acentuación.', [
  ['Poesía', 'Se escribe en versos que forman estrofas. La rima consonante repite vocales y consonantes desde la última vocal tónica (canción/corazón); la asonante solo las vocales (luna/espuma).'],
  ['Recursos literarios', 'Comparación (blanco como la nieve), personificación (el sol sonríe), metáfora (tus ojos son luceros).'],
  ['Grados del adjetivo', 'Positivo (alto), comparativo (más alto que, tan alto como, menos alto que) y superlativo (altísimo, muy alto).'],
  ['Acentuación', 'Agudas: tilde si acaban en n, s o vocal (canción). Llanas: tilde si no acaban en n, s o vocal (árbol). Esdrújulas: siempre (música).']
], {
  'Rima y recursos': ['Analiza los poemas.', [
    ['Canción / corazón', '¿Qué rima tienen?', 'Consonante', ['Asonante', 'No riman'], 'Coinciden vocales y consonantes: -ón.'],
    ['Luna / espuma', '¿Qué rima tienen?', 'Asonante', ['Consonante', 'No riman'], 'Solo coinciden las vocales u-a.'],
    ['«Blanca como la nieve»', '¿Qué recurso es?', 'Comparación', ['Personificación', 'Metáfora'], 'Usa como.'],
    ['«El viento canta en los árboles»', '¿Qué recurso es?', 'Personificación', ['Comparación', 'Rima'], 'El viento hace algo humano.'],
    ['«Tus ojos son dos luceros»', '¿Qué recurso es?', 'Metáfora', ['Comparación', 'Personificación'], 'Identifica sin usar como.'],
    ['Cada línea de un poema se llama…', 'Elige la respuesta.', 'Verso', ['Estrofa', 'Párrafo'], 'Un grupo de versos es una estrofa.']
  ]],
  'Grados del adjetivo': ['Positivo, comparativo y superlativo.', [
    ['El faro es altísimo.', '¿En qué grado está el adjetivo?', 'Superlativo', ['Positivo', 'Comparativo'], 'Terminación -ísimo.'],
    ['Mi perro es tan rápido como el tuyo.', '¿En qué grado está?', 'Comparativo de igualdad', ['Superlativo', 'Positivo'], 'Tan… como.'],
    ['El mar está tranquilo.', '¿En qué grado está?', 'Positivo', ['Comparativo', 'Superlativo'], 'Sin comparar.'],
    ['El tren es más lento que el avión.', '¿En qué grado está?', 'Comparativo de superioridad', ['Comparativo de inferioridad', 'Superlativo'], 'Más… que.'],
    ['El superlativo de «bueno» puede ser…', 'Elige la respuesta.', 'Buenísimo u óptimo', ['Más bueno', 'Bonito'], 'Formas del superlativo.'],
    ['Menos frío que…', '¿Qué comparativo es?', 'De inferioridad', ['De igualdad', 'De superioridad'], 'Menos… que.']
  ]],
  'Pon la tilde': ['Aplica las reglas generales de acentuación.', [
    ['Elige la palabra bien escrita.', '', 'canción', ['cancion', 'cáncion'], 'Aguda acabada en n: lleva tilde.'],
    ['Elige la palabra bien escrita.', '', 'árbol', ['arbol', 'arból'], 'Llana acabada en l: lleva tilde.'],
    ['Elige la palabra bien escrita.', '', 'música', ['musica', 'musíca'], 'Esdrújula: siempre lleva tilde.'],
    ['Elige la palabra bien escrita.', '', 'reloj', ['relój', 'réloj'], 'Aguda acabada en j: sin tilde.'],
    ['Elige la palabra bien escrita.', '', 'examen', ['exámen', 'examén'], 'Llana acabada en n: sin tilde.'],
    ['Palabra con la sílaba tónica en la antepenúltima sílaba', '¿Cómo se llama?', 'Esdrújula', ['Aguda', 'Llana'], 'Como pájaro.']
  ]]
})
languageTopic(4, 4, 'Una pregunta, por favor', 'La entrevista · Texto, enunciado y oración · Familias de palabras.', [
  ['La entrevista', 'Conversación entre entrevistador y entrevistado. Se preparan preguntas claras, directas y abiertas. Por escrito, se marca quién habla.'],
  ['Texto, enunciado y oración', 'Un texto se forma con enunciados. Los enunciados con verbo son oraciones; los que no tienen verbo son frases.'],
  ['Familia de palabras', 'Palabras que comparten la misma raíz o lexema: pan, panadero, panadería, empanada.']
], {
  'Buenas preguntas': ['Prepara una entrevista.', [
    ['¿Cuál es la mejor pregunta para conocer el trabajo de una bombera?', 'Elige la respuesta.', '¿Qué es lo que más te gusta de tu trabajo?', ['¿Te gusta?', '¿Sí o no?'], 'Las preguntas abiertas dan más información.'],
    ['Persona que hace las preguntas', '¿Cómo se llama?', 'Entrevistador', ['Entrevistado', 'Narrador'], 'Prepara y dirige la entrevista.'],
    ['Persona que responde', '¿Cómo se llama?', 'Entrevistado', ['Entrevistador', 'Público'], 'Es el protagonista.'],
    ['Antes de la entrevista conviene…', 'Elige la respuesta.', 'Informarse sobre la persona entrevistada', ['No preparar nada', 'Inventar las respuestas'], 'Así las preguntas serán mejores.'],
    ['Durante la entrevista hay que…', 'Elige la respuesta.', 'Escuchar con atención y no interrumpir', ['Hablar a la vez', 'Mirar el móvil'], 'Respeto y lenguaje corporal.'],
    ['Las preguntas directas llevan…', 'Elige la respuesta.', 'Signos de interrogación al principio y al final', ['Solo al final', 'Comillas'], '¿…?']
  ]],
  'Oraciones y frases': ['Distingue oraciones y frases.', [
    ['¡Buenos días!', '¿Es oración o frase?', 'Frase', ['Oración', 'Texto'], 'No tiene verbo.'],
    ['La alcaldesa responde a los niños.', '¿Es oración o frase?', 'Oración', ['Frase', 'Palabra'], 'Tiene verbo: responde.'],
    ['¡Qué entrevista tan interesante!', '¿Es oración o frase?', 'Frase', ['Oración', 'Párrafo'], 'No hay verbo.'],
    ['¿Desde cuándo eres bombero?', '¿Es oración o frase?', 'Oración', ['Frase', 'Texto'], 'Tiene verbo: eres.'],
    ['Un conjunto de enunciados relacionados forma…', 'Elige la respuesta.', 'Un texto', ['Una sílaba', 'Una letra'], 'El texto tiene sentido completo.'],
    ['¿Qué tienen todas las oraciones?', 'Elige la respuesta.', 'Un verbo', ['Un adverbio', 'Una coma'], 'El verbo es imprescindible.']
  ]],
  'Familias de palabras': ['Agrupa palabras por su raíz.', [
    ['Mar, marinero, marítimo…', '¿Qué palabra pertenece a la familia?', 'Marea', ['Martes', 'Marco'], 'Comparten el lexema mar-.'],
    ['Flor, florero, florista…', '¿Qué palabra pertenece a la familia?', 'Florecer', ['Flotar', 'Fresa'], 'Comparten flor-.'],
    ['¿Qué palabra NO es de la familia de «pan»?', 'Elige la respuesta.', 'Pantalón', ['Panadería', 'Empanada'], 'Pantalón no deriva de pan.'],
    ['Zapato, zapatero, zapatería', '¿Qué parte comparten?', 'El lexema o raíz', ['El prefijo', 'La tilde'], 'Zapat-.'],
    ['Libro, librería, librero…', '¿Qué palabra falta?', 'Libreta', ['Libra', 'Liebre'], 'Comparten libr-.'],
    ['¿Qué es una familia de palabras?', 'Elige la respuesta.', 'Palabras con la misma raíz', ['Palabras que riman', 'Palabras del mismo tema sin raíz común'], 'Lo segundo sería un campo semántico.']
  ]]
})
languageTopic(4, 5, 'En primera persona', 'El diario y la carta · Prefijos y sufijos · Pronombres personales y demostrativos.', [
  ['El diario', 'Texto personal escrito en primera persona, con la fecha, donde contamos lo que nos pasa y sentimos.'],
  ['La carta', 'Lugar y fecha, saludo, cuerpo, despedida y firma. Puede llevar posdata (P. D.).'],
  ['Prefijos y sufijos', 'Los prefijos van delante (in-, des-, re-, sub-). Los sufijos van detrás: -ero (oficio: panadero), -ito (diminutivo: casita), -azo (aumentativo), -dad (cualidad: bondad).'],
  ['Pronombres', 'Sustituyen al nombre. Personales: yo, tú, él, ella, nosotros, vosotros, ellos. Demostrativos: este, ese, aquel (y sus femeninos y plurales) cuando van solos.']
], {
  'Querido diario': ['La carta y el diario.', [
    ['«Querida abuela:»', '¿Qué parte de la carta es?', 'El saludo', ['La despedida', 'La firma'], 'Se escribe con dos puntos.'],
    ['«Un abrazo muy fuerte,»', '¿Qué parte de la carta es?', 'La despedida', ['El saludo', 'El cuerpo'], 'Va antes de la firma.'],
    ['«P. D.: No olvides traer las fotos.»', '¿Qué es?', 'La posdata', ['El saludo', 'El membrete'], 'Algo que se añade al final.'],
    ['En un diario se escribe en…', 'Elige la respuesta.', 'Primera persona', ['Tercera persona', 'Segunda persona'], 'Yo cuento lo que me pasa.'],
    ['¿Qué no puede faltar en cada entrada de un diario?', 'Elige la respuesta.', 'La fecha', ['Un dibujo', 'Un titular'], 'Para saber cuándo ocurrió.'],
    ['¿Qué texto es más personal?', 'Elige la respuesta.', 'Un diario', ['Una noticia', 'Una receta'], 'Expresa sentimientos propios.']
  ]],
  'Prefijos y sufijos': ['Forma palabras nuevas.', [
    ['Panadero, cartero, jardinero', '¿Qué indica el sufijo -ero?', 'Oficio', ['Lugar pequeño', 'Lo contrario'], 'Profesión.'],
    ['Casita, perrito', '¿Qué indica el sufijo -ito?', 'Diminutivo, algo pequeño', ['Oficio', 'Lo contrario'], 'Tamaño pequeño o cariño.'],
    ['Submarino, subterráneo', '¿Qué significa el prefijo sub-?', 'Debajo', ['Encima', 'Antes'], 'Bajo el mar, bajo la tierra.'],
    ['Bondad, felicidad', '¿Qué forma el sufijo -dad?', 'Nombres de cualidades', ['Verbos', 'Diminutivos'], 'Nombres abstractos.'],
    ['Infeliz', '¿Qué significa?', 'No feliz', ['Muy feliz', 'Feliz otra vez'], 'In- indica negación.'],
    ['¿Qué palabra tiene sufijo aumentativo?', 'Elige la respuesta.', 'Perrazo', ['Perrito', 'Perrera'], '-azo indica tamaño grande.']
  ]],
  'Pronombres': ['Personales y demostrativos.', [
    ['«Ana y yo fuimos al cine.» ¿Qué pronombre puede sustituir a «Ana y yo»?', 'Elige la respuesta.', 'Nosotras', ['Ellas', 'Vosotras'], 'Primera persona del plural.'],
    ['«Luis juega al fútbol.» → «___ juega al fútbol.»', 'Elige el pronombre.', 'Él', ['Ella', 'Ellos'], 'Tercera persona del singular.'],
    ['«Quiero ese.»', '¿Qué es «ese»?', 'Un pronombre demostrativo', ['Un determinante', 'Un verbo'], 'Va solo, sin nombre.'],
    ['«Quiero ese lápiz.»', '¿Qué es «ese»?', 'Un determinante demostrativo', ['Un pronombre', 'Un adverbio'], 'Acompaña al nombre lápiz.'],
    ['¿Qué pronombre es de segunda persona del plural?', 'Elige la respuesta.', 'Vosotros', ['Nosotros', 'Ellos'], 'Vosotros/vosotras.'],
    ['¿Para qué sirven los pronombres?', 'Elige la respuesta.', 'Para no repetir los nombres', ['Para indicar el tiempo', 'Para unir oraciones'], 'Sustituyen al nombre.']
  ]]
})
languageTopic(4, 6, 'Cuentos compartidos', 'El cuento, la leyenda y la novela · Inicio, nudo y desenlace · La raya de diálogo · El verbo.', [
  ['Narraciones', 'El cuento es breve y con pocos personajes; la leyenda mezcla hechos reales y fantásticos de un lugar; la novela es larga y con muchos personajes.'],
  ['Estructura', 'Inicio (planteamiento), nudo (conflicto) y desenlace (solución).'],
  ['El verbo', 'Tiene raíz y desinencia (cant-amos). Expresa persona, número y tiempo. Tres conjugaciones: -ar, -er, -ir.'],
  ['Raya de diálogo', '—¿Vienes? —preguntó Sara.']
], {
  '¿Cuento, leyenda o novela?': ['Distingue los tipos de narración.', [
    ['Relato largo, con muchos personajes y capítulos', '¿Qué es?', 'Una novela', ['Un cuento', 'Una fábula'], 'Como Harry Potter o Las aventuras de Tom Sawyer.'],
    ['Relato tradicional que explica el origen de un lugar mezclando realidad y fantasía', '¿Qué es?', 'Una leyenda', ['Una novela', 'Una noticia'], 'Se transmite de generación en generación.'],
    ['Relato breve con pocos personajes', '¿Qué es?', 'Un cuento', ['Una novela', 'Un diario'], 'Se lee de una vez.'],
    ['La parte donde surge el problema', '¿Cuál es?', 'El nudo', ['El inicio', 'El desenlace'], 'Es el conflicto.'],
    ['La parte donde se resuelve el problema', '¿Cuál es?', 'El desenlace', ['El nudo', 'El inicio'], 'Es el final.'],
    ['Persona que cuenta la historia', '¿Cómo se llama?', 'Narrador', ['Protagonista', 'Lector'], 'Puede ser un personaje o no.']
  ]],
  'Conjuga el verbo': ['Raíz, desinencia, persona y tiempo.', [
    ['Cantamos', '¿Cuál es la raíz?', 'cant-', ['-amos', 'canta-'], 'La desinencia es -amos.'],
    ['Corrían', '¿A qué conjugación pertenece?', 'Segunda (-er)', ['Primera (-ar)', 'Tercera (-ir)'], 'Correr.'],
    ['Escribiré', '¿En qué tiempo está?', 'Futuro', ['Presente', 'Pasado'], 'Acción que ocurrirá.'],
    ['Vivís', '¿Qué persona es?', 'Segunda del plural', ['Primera del singular', 'Tercera del plural'], 'Vosotros vivís.'],
    ['Saltó', '¿Qué persona es?', 'Tercera del singular', ['Primera del plural', 'Segunda del singular'], 'Él o ella saltó.'],
    ['Partir', '¿A qué conjugación pertenece?', 'Tercera (-ir)', ['Primera (-ar)', 'Segunda (-er)'], 'Termina en -ir.']
  ]],
  'Diálogos bien escritos': ['Usa la raya de diálogo.', [
    ['Elige el diálogo bien escrito.', '', '—¿Dónde está el mapa? —preguntó Hugo.', ['¿Dónde está el mapa? preguntó Hugo.', '-¿Dónde está el mapa?- preguntó Hugo'], 'Raya al principio y antes del narrador.'],
    ['¿Para qué sirve la raya de diálogo?', 'Elige la respuesta.', 'Para indicar que habla un personaje', ['Para separar sílabas', 'Para terminar el texto'], 'Introduce las intervenciones.'],
    ['—Ven aquí —dijo mamá—. Tengo una sorpresa.', '¿Quién dice «Tengo una sorpresa»?', 'Mamá', ['El narrador', 'Nadie'], 'La raya vuelve a abrir la intervención.'],
    ['En un diálogo, cada intervención va…', 'Elige la respuesta.', 'En una línea nueva', ['Todas seguidas', 'Entre paréntesis'], 'Facilita la lectura.'],
    ['«Susurró», «exclamó», «respondió»', '¿Qué tipo de verbos son?', 'Verbos de habla', ['Verbos de movimiento', 'Adverbios'], 'Indican cómo se dice algo.'],
    ['La leyenda de la Cueva del Agua o de los tesoros escondidos de una ciudad…', '¿Qué tipo de narración es?', 'Leyenda', ['Novela', 'Receta'], 'Relatos tradicionales de un lugar.']
  ]]
})
languageTopic(4, 7, 'Al pie de la letra', 'Los textos instructivos · Conectores de orden · Preposiciones, conjunciones e interjecciones.', [
  ['Texto instructivo', 'Explica cómo hacer algo: experimentos, montajes, uso de aparatos. Tiene materiales y pasos numerados o con conectores de orden.'],
  ['Conectores de orden', 'Primero, en primer lugar, a continuación, después, luego, por último, finalmente.'],
  ['Preposiciones', 'a, ante, bajo, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, sobre, tras.'],
  ['Conjunciones e interjecciones', 'Las conjunciones unen palabras u oraciones (y, o, pero, porque). Las interjecciones expresan emociones (¡ay!, ¡oh!, ¡uf!).']
], {
  'Sigue las instrucciones': ['Comprende los textos instructivos.', [
    ['Experimento: 1. Llena un vaso de agua. 2. Añade sal. 3. Echa un huevo.', '¿Cuál es el segundo paso?', 'Añadir sal', ['Echar el huevo', 'Llenar el vaso'], 'Sigue el orden de los números.'],
    ['¿Qué se escribe antes de los pasos?', 'Elige la respuesta.', 'Los materiales necesarios', ['La moraleja', 'Los personajes'], 'Hay que tenerlo todo preparado.'],
    ['«___ conecta el cable; ___ pulsa el botón.»', 'Elige los conectores.', 'Primero… después', ['Aunque… pero', 'Encima… debajo'], 'Conectores de orden.'],
    ['¿Qué conector usarías para el último paso?', 'Elige la respuesta.', 'Por último', ['En primer lugar', 'Sin embargo'], 'Indica el final.'],
    ['El manual de una tablet es un texto…', 'Elige la respuesta.', 'Instructivo', ['Narrativo', 'Poético'], 'Explica cómo usar un aparato.'],
    ['Los verbos de las instrucciones suelen ir en…', 'Elige la respuesta.', 'Imperativo o infinitivo', ['Pasado', 'Futuro'], '«Pulsa», «pulsar».']
  ]],
  'Preposiciones': ['Completa con la preposición adecuada.', [
    ['Voy ___ el colegio.', 'Elige la preposición.', 'hacia', ['sin', 'ante'], 'Indica dirección.'],
    ['Escribo ___ lápiz.', 'Elige la preposición.', 'con', ['sin', 'tras'], 'Indica instrumento.'],
    ['El gato está ___ la mesa.', 'Elige la preposición.', 'bajo', ['hacia', 'según'], 'Indica posición debajo.'],
    ['Café ___ azúcar, por favor.', 'Elige la preposición.', 'sin', ['con', 'desde'], 'Indica ausencia.'],
    ['¿Qué palabra es una preposición?', 'Elige la respuesta.', 'Desde', ['Pero', '¡Uf!'], 'Pertenece a la lista de preposiciones.'],
    ['Trabajó ___ la mañana.', 'Elige la preposición.', 'durante', ['contra', 'bajo'], 'Indica tiempo.']
  ]],
  'Conjunciones e interjecciones': ['Clasifica estas palabras.', [
    ['¡Ay, qué daño!', '¿Qué es «¡ay!»?', 'Una interjección', ['Una conjunción', 'Una preposición'], 'Expresa dolor.'],
    ['Quiero agua porque tengo sed.', '¿Qué es «porque»?', 'Una conjunción', ['Una interjección', 'Un adverbio'], 'Une dos oraciones (causa).'],
    ['¿Té o café?', '¿Qué es «o»?', 'Una conjunción', ['Una preposición', 'Un artículo'], 'Indica alternativa.'],
    ['¡Bravo!', '¿Qué expresa la interjección?', 'Alegría o admiración', ['Dolor', 'Miedo'], 'Celebración.'],
    ['Las interjecciones se escriben normalmente…', 'Elige la respuesta.', 'Entre signos de exclamación', ['Entre paréntesis', 'Sin signos'], '¡Oh!'],
    ['Es pequeño, pero muy fuerte.', '¿Qué expresa «pero»?', 'Oposición', ['Suma', 'Causa'], 'Conjunción adversativa.']
  ]]
})
languageTopic(4, 8, 'Una lengua: un mundo', 'La comunicación y las lenguas · Lengua de signos y braille · El texto expositivo · El punto y coma.', [
  ['La comunicación', 'Emisor, receptor, mensaje, código, canal y contexto. Puede ser verbal (con palabras) o no verbal (gestos, imágenes, señales).'],
  ['Otras formas de comunicar', 'La lengua de signos usa las manos, la cara y el cuerpo. El braille es un sistema de lectura con puntos en relieve para personas ciegas.'],
  ['Texto expositivo', 'Explica un tema de forma clara y ordenada: introducción, desarrollo y conclusión. Usa conectores de explicación (es decir, por ejemplo) y contraste (sin embargo).'],
  ['Punto y coma', 'Separa elementos largos de una enumeración que ya llevan comas: en verano, playa; en invierno, montaña.']
], {
  'Comunicamos': ['Elementos y formas de comunicación.', [
    ['La persona que envía el mensaje', '¿Cómo se llama?', 'Emisor', ['Receptor', 'Canal'], 'Quien habla o escribe.'],
    ['El medio por el que viaja el mensaje (el aire, el papel…)', '¿Cómo se llama?', 'Canal', ['Código', 'Contexto'], 'Vía de transmisión.'],
    ['Sistema de puntos en relieve que leen las personas ciegas', '¿Cómo se llama?', 'Braille', ['Morse', 'Lengua de signos'], 'Lo inventó Louis Braille.'],
    ['Lengua que usa las manos, la expresión de la cara y el cuerpo', '¿Cómo se llama?', 'Lengua de signos', ['Braille', 'Latín'], 'La usan muchas personas sordas.'],
    ['Un semáforo en rojo', '¿Qué tipo de comunicación es?', 'No verbal', ['Verbal oral', 'Verbal escrita'], 'No usa palabras.'],
    ['El conjunto de signos y reglas que comparten emisor y receptor', '¿Cómo se llama?', 'Código', ['Canal', 'Mensaje'], 'Por ejemplo, el castellano.']
  ]],
  'Explícalo claro': ['El texto expositivo y sus conectores.', [
    ['¿Qué pretende un texto expositivo?', 'Elige la respuesta.', 'Explicar un tema', ['Contar un cuento', 'Expresar sentimientos'], 'Informa y explica.'],
    ['«Los mamíferos tienen pelo; ___, el perro y la ballena.»', 'Elige el conector.', 'por ejemplo', ['sin embargo', 'por último'], 'Conector de ejemplificación.'],
    ['«Es un ave; ___, no puede volar.»', 'Elige el conector.', 'sin embargo', ['es decir', 'por ejemplo'], 'Conector de contraste.'],
    ['«Es herbívoro, ___, solo come plantas.»', 'Elige el conector.', 'es decir', ['sin embargo', 'pero'], 'Conector de explicación.'],
    ['Al exponer oralmente un tema conviene…', 'Elige la respuesta.', 'Controlar el volumen y el ritmo de la voz', ['Hablar muy bajo', 'Leer sin mirar al público'], 'Así todos entienden.'],
    ['Partes del texto expositivo', 'Elige la respuesta.', 'Introducción, desarrollo y conclusión', ['Inicio, nudo y desenlace', 'Saludo y despedida'], 'Estructura clara.']
  ]],
  'Punto y coma': ['Usa el punto y coma.', [
    ['Elige la oración bien puntuada.', '', 'Laura trae la fruta; Pablo, el pan; y yo, el agua.', ['Laura trae la fruta, Pablo, el pan, y yo, el agua.', 'Laura trae; la fruta Pablo el pan y yo el agua.'], 'El punto y coma separa elementos que ya llevan coma.'],
    ['¿Para qué sirve el punto y coma en una enumeración?', 'Elige la respuesta.', 'Para separar elementos que ya llevan comas', ['Para cerrar preguntas', 'Para abrir diálogos'], 'Evita confusiones.'],
    ['Después del punto y coma se escribe…', 'Elige la respuesta.', 'Minúscula', ['Mayúscula siempre', 'Un número'], 'No es un punto.'],
    ['El punto y coma indica una pausa…', 'Elige la respuesta.', 'Mayor que la coma y menor que el punto', ['Igual que el punto final', 'Menor que la coma'], 'Pausa intermedia.'],
    ['¿Qué signo es «;»?', 'Elige la respuesta.', 'Punto y coma', ['Dos puntos', 'Coma'], 'Los dos puntos son «:».'],
    ['En España, además del castellano, son lenguas cooficiales…', 'Elige la respuesta.', 'El catalán, el gallego y el euskera', ['El inglés y el francés', 'El latín y el griego'], 'Riqueza lingüística.']
  ]]
})
languageTopic(4, 9, 'Puro teatro', 'El texto teatral: diálogo, monólogo y acotaciones · Sujeto y predicado · Las frases hechas.', [
  ['El teatro', 'Se escribe para representarse. Diálogo (varios personajes), monólogo (uno solo), acotaciones (indicaciones entre paréntesis).'],
  ['Sujeto y predicado', 'El sujeto concuerda con el verbo en número y persona. Para encontrarlo, pregunta al verbo «¿quién?».'],
  ['Frases hechas', 'Expresiones con un significado distinto del literal: «estar en las nubes» (estar distraído), «costar un ojo de la cara» (ser muy caro).']
], {
  'En escena': ['Diálogo, monólogo y acotaciones.', [
    ['HAMLET: (Solo en el escenario.) Ser o no ser…', '¿Qué es?', 'Un monólogo', ['Un diálogo', 'Una acotación'], 'Habla un único personaje.'],
    ['(La luz se apaga lentamente.)', '¿Qué es?', 'Una acotación', ['Un diálogo', 'Un verso'], 'Indicación escénica.'],
    ['LUIS: —¿Vienes?  MARTA: —Sí, ya voy.', '¿Qué es?', 'Un diálogo', ['Un monólogo', 'Una acotación'], 'Hablan dos personajes.'],
    ['Persona que dirige a los actores', '¿Cómo se llama?', 'Director o directora', ['Apuntador', 'Espectador'], 'Coordina la representación.'],
    ['Los objetos y muebles del escenario', '¿Cómo se llaman?', 'Decorado y atrezo', ['Acotaciones', 'Actos'], 'Ambientan la obra.'],
    ['La postura y los movimientos en el teatro…', 'Elige la respuesta.', 'Transmiten emociones al público', ['No importan', 'Distraen siempre'], 'Expresión corporal.']
  ]],
  'Encuentra el sujeto': ['Sujeto, predicado y concordancia.', [
    ['Las actrices saludan al público.', '¿Cuál es el sujeto?', 'Las actrices', ['saludan al público', 'al público'], '¿Quién saluda?'],
    ['Al final de la obra aplaudió todo el colegio.', '¿Cuál es el sujeto?', 'todo el colegio', ['Al final de la obra', 'aplaudió'], 'El sujeto puede ir detrás del verbo.'],
    ['Elige la oración con concordancia correcta.', '', 'Los niños representan la obra.', ['Los niños representa la obra.', 'El niño representan la obra.'], 'Sujeto y verbo en plural.'],
    ['Preparamos el escenario.', '¿Cuál es el sujeto?', 'Nosotros (omitido)', ['el escenario', 'Preparamos'], 'Sujeto omitido o elíptico.'],
    ['El núcleo del predicado es…', 'Elige la respuesta.', 'El verbo', ['El nombre', 'El adjetivo'], 'Palabra principal del predicado.'],
    ['La directora da instrucciones.', '¿Cuál es el predicado?', 'da instrucciones', ['La directora', 'instrucciones'], 'Lo que se dice del sujeto.']
  ]],
  'Frases hechas': ['Descubre su significado.', [
    ['«Estar en las nubes»', '¿Qué significa?', 'Estar distraído', ['Viajar en avión', 'Estar muy alto'], 'No se toma al pie de la letra.'],
    ['«Costar un ojo de la cara»', '¿Qué significa?', 'Ser muy caro', ['Doler un ojo', 'Ser barato'], 'Expresión de precio alto.'],
    ['«Meter la pata»', '¿Qué significa?', 'Equivocarse', ['Tropezar', 'Bailar'], 'Cometer un error.'],
    ['«Ser pan comido»', '¿Qué significa?', 'Ser muy fácil', ['Tener hambre', 'Comer pan'], 'Algo sencillo.'],
    ['«Estar con la mosca detrás de la oreja»', '¿Qué significa?', 'Sospechar algo', ['Tener un insecto', 'Oír mal'], 'Desconfiar.'],
    ['«Romper el hielo»', '¿Qué significa?', 'Empezar a hablar en una situación tensa', ['Romper un cubito', 'Patinar'], 'Iniciar la conversación.']
  ]]
})
