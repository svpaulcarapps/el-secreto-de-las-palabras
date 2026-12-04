// Temas de Lengua Castellana y Literatura: 3.º (unidades 5-9), 4.º, 5.º y 6.º de Primaria.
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

// ---------- 5.º de Primaria ----------
languageTopic(5, 1, '¡Por nuestra salud!', 'El anuncio publicitario y de radio · Hipérbole y juegos de palabras · Texto y oración.', [
  ['La publicidad', 'El anuncio quiere convencer para comprar un producto o cambiar un hábito. Usa eslóganes, imágenes, música y efectos sonoros. Los anuncios de radio solo usan sonido.'],
  ['Lenguaje figurado', 'Hipérbole: exageración («te lo he dicho mil veces»). Juego de palabras: usa dobles sentidos o sonidos parecidos para llamar la atención.'],
  ['Texto y oración', 'Un texto tiene unidad de sentido. Las oraciones tienen verbo; los enunciados sin verbo son frases.']
], {
  'Anuncios que convencen': ['Analiza la publicidad.', [
    ['«¡Muévete! 30 minutos de deporte al día te cambian la vida.»', '¿Qué pretende el anuncio?', 'Convencer de hacer deporte', ['Contar un cuento', 'Explicar una receta'], 'La publicidad busca convencer.'],
    ['Frase breve y fácil de recordar de un anuncio', '¿Cómo se llama?', 'Eslogan', ['Titular', 'Moraleja'], 'Como «Come sano, vive mejor».'],
    ['En un anuncio de radio, ¿qué recursos se usan?', 'Elige la respuesta.', 'Voces, música y efectos sonoros', ['Solo imágenes', 'Solo texto escrito'], 'La radio solo tiene sonido.'],
    ['Un anuncio dice: «¡Con este zumo serás el más rápido del mundo!»', '¿Qué actitud debes tener?', 'Leerlo con espíritu crítico', ['Creerlo todo', 'Comprar diez'], 'La publicidad exagera.'],
    ['Campaña del ministerio para lavarse las manos', '¿Qué tipo de anuncio es?', 'Institucional o de servicio público', ['Comercial', 'Un cuento'], 'No vende, aconseja.'],
    ['Persona que crea anuncios', '¿Cómo se llama?', 'Publicista', ['Bibliotecaria', 'Mecánica'], 'Trabaja en publicidad.']
  ]],
  'Hipérboles y juegos': ['Reconoce el lenguaje figurado.', [
    ['«Tengo tanta hambre que me comería un elefante.»', '¿Qué recurso es?', 'Hipérbole', ['Comparación', 'Personificación'], 'Es una exageración.'],
    ['«Te lo he dicho un millón de veces.»', '¿Qué recurso es?', 'Hipérbole', ['Metáfora', 'Pregunta retórica'], 'Nadie lo ha dicho un millón de veces.'],
    ['«Fruta fresca, ¡frescura que refresca!»', '¿Qué recurso usa?', 'Juego de palabras', ['Hipérbole', 'Monólogo'], 'Juega con sonidos parecidos.'],
    ['«Estoy muerto de cansancio.»', '¿Qué significa?', 'Estoy muy cansado', ['He muerto', 'No estoy cansado'], 'Hipérbole de uso cotidiano.'],
    ['¿Para qué usa la publicidad la hipérbole?', 'Elige la respuesta.', 'Para llamar la atención', ['Para informar con exactitud', 'Para aburrir'], 'Exagera para impactar.'],
    ['El lenguaje figurado…', 'Elige la respuesta.', 'No se interpreta al pie de la letra', ['Siempre es literal', 'Solo aparece en recetas'], 'Tiene un sentido distinto del literal.']
  ]],
  '¿Oración o frase?': ['Texto, oración y frase.', [
    ['¡Buen provecho!', '¿Es oración o frase?', 'Frase', ['Oración', 'Texto'], 'No tiene verbo.'],
    ['Bebe agua después del deporte.', '¿Es oración o frase?', 'Oración', ['Frase', 'Párrafo'], 'Tiene verbo: bebe.'],
    ['¡Qué rico!', '¿Es oración o frase?', 'Frase', ['Oración', 'Texto'], 'Sin verbo.'],
    ['Un conjunto de enunciados con unidad de sentido', '¿Qué es?', 'Un texto', ['Una sílaba', 'Un verbo'], 'Tiene coherencia.'],
    ['El agua es esencial para la vida.', '¿Cuál es el verbo?', 'es', ['agua', 'vida'], 'Verbo ser.'],
    ['¿Qué debe tener un texto?', 'Elige la respuesta.', 'Coherencia y cohesión', ['Solo dibujos', 'Palabras sueltas'], 'Ideas relacionadas y bien unidas.']
  ]]
})
languageTopic(5, 2, 'Arte sonoro', 'La descripción de objetos, lugares y escenas · Conectores de tiempo y espacio · Palabras monosémicas y polisémicas.', [
  ['Describir', 'Objetos (forma, tamaño, material, uso), lugares (de lo general a lo particular) y escenas (qué ocurre y quién aparece). Una audioguía describe con la voz.'],
  ['Conectores', 'De espacio: a la izquierda, en el centro, al fondo. De tiempo: primero, mientras, después, finalmente. Dan orden y cohesión.'],
  ['Monosémicas y polisémicas', 'Monosémicas: un solo significado (lápiz). Polisémicas: varios significados relacionados (banco: asiento / entidad; hoja: de árbol / de papel).']
], {
  'Una o muchas': ['Palabras monosémicas y polisémicas.', [
    ['Banco: «me siento en el banco» / «guardo dinero en el banco»', '¿Qué tipo de palabra es?', 'Polisémica', ['Monosémica', 'Extranjera'], 'Tiene varios significados.'],
    ['Termómetro', '¿Qué tipo de palabra es?', 'Monosémica', ['Polisémica', 'Homógrafa'], 'Un solo significado.'],
    ['Hoja (de un árbol, de papel, de un cuchillo)', '¿Qué tipo de palabra es?', 'Polisémica', ['Monosémica', 'Antónima'], 'Varios significados.'],
    ['«El ratón del ordenador no funciona.»', '¿Qué significa aquí ratón?', 'Un dispositivo del ordenador', ['Un animal', 'Un juguete'], 'El contexto aclara el significado.'],
    ['¿Cómo sabemos qué significado tiene una palabra polisémica?', 'Elige la respuesta.', 'Por el contexto', ['Por la tilde', 'Por su longitud'], 'La frase nos ayuda.'],
    ['Cabo (de una cuerda, en la costa, en el ejército)', '¿Qué tipo de palabra es?', 'Polisémica', ['Monosémica', 'Sinónima'], 'Como el cabo de Palos.']
  ]],
  'Audioguía': ['Describe lugares y escenas con orden.', [
    ['«___ de la sala se encuentra el cuadro más famoso.»', 'Elige el conector.', 'En el centro', ['Mientras', 'Sin embargo'], 'Conector de espacio.'],
    ['«___ entras, ves la escultura; ___, la gran pintura.»', 'Elige los conectores.', 'Primero… después', ['Encima… debajo', 'Pero… aunque'], 'Conectores de tiempo.'],
    ['Una audioguía de museo es…', 'Elige la respuesta.', 'Una descripción grabada para escuchar', ['Un mapa en papel', 'Un cuento escrito'], 'Se escucha mientras visitas.'],
    ['Al describir una escena se cuenta…', 'Elige la respuesta.', 'Qué ocurre, quién aparece y dónde', ['Solo el precio', 'Solo los colores'], 'Como si fuera una foto.'],
    ['¿Qué palabras ayudan más a describir?', 'Elige la respuesta.', 'Adjetivos precisos', ['Interjecciones', 'Números'], 'Precisan cómo es algo.'],
    ['«Mientras la orquesta tocaba, el público escuchaba en silencio.»', '¿Qué conector de tiempo aparece?', 'Mientras', ['Silencio', 'Orquesta'], 'Indica simultaneidad.']
  ]],
  'Describe el objeto': ['Describe con precisión.', [
    ['Una guitarra: de madera, con seis cuerdas y una caja hueca.', '¿Qué rasgo indica el material?', 'De madera', ['Seis cuerdas', 'Caja hueca'], 'Material.'],
    ['Al describir un objeto, ¿qué no suele ser necesario?', 'Elige la respuesta.', 'Lo que hiciste ayer', ['La forma', 'Su uso'], 'Nos centramos en el objeto.'],
    ['«Redondo, plateado y frío al tacto.»', '¿Qué sentidos se usan?', 'Vista y tacto', ['Oído y gusto', 'Olfato y oído'], 'Plateado (vista), frío (tacto).'],
    ['El orden de una buena descripción', 'Elige la respuesta.', 'De lo general a lo particular', ['Al azar', 'Del final al principio'], 'Primero lo global, luego los detalles.'],
    ['«Su sonido era tan dulce como la miel.»', '¿Qué recurso es?', 'Comparación', ['Hipérbole', 'Metáfora'], 'Usa «como».'],
    ['Instrumento de viento de metal con pistones', '¿Cuál es?', 'La trompeta', ['El violín', 'El tambor'], 'Descripción precisa.']
  ]]
})
languageTopic(5, 3, 'Versoladas', 'La poesía: rima, medida y figuras · Géneros literarios · Sílabas y acentuación · Concordancia de nombre y adjetivo.', [
  ['Géneros literarios', 'Lírica (expresa sentimientos, suele ir en verso), narrativa (cuenta historias) y teatro o dramático (para representar).'],
  ['El verso', 'Se cuentan sus sílabas métricas. Rima consonante (coinciden vocales y consonantes) y asonante (solo vocales). Metáfora: identificar una cosa con otra sin «como».'],
  ['Acentuación', 'Sílaba tónica: la que suena más fuerte. Agudas, llanas, esdrújulas y sobresdrújulas (estas últimas siempre con tilde: dígamelo).'],
  ['Concordancia', 'El nombre y el adjetivo concuerdan en género y número: flores rojas, mar azul.']
], {
  'Géneros literarios': ['Clasifica los textos literarios.', [
    ['Un poema que expresa la tristeza de despedirse del mar', '¿Qué género es?', 'Lírico', ['Narrativo', 'Dramático'], 'Expresa sentimientos.'],
    ['Una novela de aventuras de piratas', '¿Qué género es?', 'Narrativo', ['Lírico', 'Dramático'], 'Cuenta una historia.'],
    ['Una obra escrita para representarse en el escenario', '¿Qué género es?', 'Dramático o teatral', ['Lírico', 'Narrativo'], 'Con diálogos y acotaciones.'],
    ['Una fábula', '¿Qué género es?', 'Narrativo', ['Lírico', 'Dramático'], 'Cuenta una historia breve.'],
    ['Un romance o una canción popular', '¿Qué género suele ser?', 'Lírico', ['Dramático', 'Expositivo'], 'Va en verso.'],
    ['¿Qué texto NO es literario?', 'Elige la respuesta.', 'Un prospecto de medicamento', ['Un poema', 'Un cuento'], 'Es un texto informativo.']
  ]],
  'Metáforas y rimas': ['Analiza los versos.', [
    ['«Tus dientes son perlas.»', '¿Qué recurso es?', 'Metáfora', ['Comparación', 'Hipérbole'], 'Identifica sin usar «como».'],
    ['Montaña / cabaña', '¿Qué rima tienen?', 'Consonante', ['Asonante', 'No riman'], 'Coincide «-aña».'],
    ['Cielo / sueño', '¿Qué rima tienen?', 'Asonante', ['Consonante', 'No riman'], 'Solo coinciden e-o.'],
    ['«La luna es un queso redondo.»', '¿Qué recurso es?', 'Metáfora', ['Personificación', 'Comparación'], 'Luna = queso.'],
    ['Un grupo de versos separado por un espacio', '¿Cómo se llama?', 'Estrofa', ['Rima', 'Sílaba'], 'Varias estrofas forman el poema.'],
    ['¿Cuántas sílabas tiene «ma-ri-po-sa»?', 'Elige la respuesta.', 'Cuatro', ['Tres', 'Cinco'], 'ma-ri-po-sa.']
  ]],
  'Concordancia y acento': ['Concordancia y clases de palabras por su acento.', [
    ['Elige la concordancia correcta.', '', 'Las olas azules', ['Las olas azul', 'La olas azules'], 'Femenino plural en las tres palabras.'],
    ['Elige la concordancia correcta.', '', 'Un poema precioso', ['Un poema preciosa', 'Unos poema precioso'], 'Masculino singular.'],
    ['Dígamelo', '¿Qué tipo de palabra es?', 'Sobresdrújula', ['Esdrújula', 'Llana'], 'Siempre lleva tilde.'],
    ['Lápiz', '¿Qué tipo de palabra es?', 'Llana', ['Aguda', 'Esdrújula'], 'Llana acabada en z: lleva tilde.'],
    ['Corazón', '¿Qué tipo de palabra es?', 'Aguda', ['Llana', 'Esdrújula'], 'Aguda acabada en n: tilde.'],
    ['Sílaba que se pronuncia con más fuerza', '¿Cómo se llama?', 'Sílaba tónica', ['Sílaba átona', 'Diptongo'], 'Las demás son átonas.']
  ]]
})
languageTopic(5, 4, 'Canal manualidades', 'El videotutorial y la explicación de procesos · Clases de determinantes · Los extranjerismos.', [
  ['Explicar un proceso', 'Un videotutorial explica paso a paso cómo hacer algo. Antes se prepara un guion: materiales, pasos ordenados y consejos.'],
  ['Determinantes', 'Artículos, demostrativos, posesivos, numerales (cardinales: tres; ordinales: tercero), indefinidos (algunos, varios), interrogativos y exclamativos (¿qué?, ¡qué!).'],
  ['Extranjerismos', 'Palabras tomadas de otras lenguas: «youtuber», «tutorial», «hobby», «pizza», «chef». Muchas tienen equivalente en español.']
], {
  'Mi videotutorial': ['Explica un proceso.', [
    ['Antes de grabar un videotutorial conviene…', 'Elige la respuesta.', 'Preparar un guion', ['Improvisarlo todo', 'Grabar sin materiales'], 'El guion ordena las ideas.'],
    ['«Primero, recorta la cartulina; después, pega los ojos.»', '¿Qué tipo de texto es?', 'Instructivo', ['Narrativo', 'Poético'], 'Explica cómo hacer algo.'],
    ['¿Qué se presenta al principio?', 'Elige la respuesta.', 'Los materiales y lo que vamos a hacer', ['El final', 'Los créditos'], 'Así el público se prepara.'],
    ['Para que se entienda bien hay que…', 'Elige la respuesta.', 'Hablar claro y enseñar cada paso', ['Hablar muy deprisa', 'Tapar la cámara'], 'Claridad.'],
    ['«Por último, deja secar una hora.»', '¿Qué conector cierra el proceso?', 'Por último', ['Deja', 'Una hora'], 'Indica el final.'],
    ['Al publicar un vídeo en internet debemos…', 'Elige la respuesta.', 'No mostrar datos personales y pedir permiso a un adulto', ['Decir dónde vivimos', 'Compartir contraseñas'], 'Uso seguro de internet.']
  ]],
  'Clases de determinantes': ['Clasifica los determinantes.', [
    ['«El tercer paso»', '¿Qué determinante es «tercer»?', 'Numeral ordinal', ['Numeral cardinal', 'Posesivo'], 'Indica orden.'],
    ['«Varios botones»', '¿Qué determinante es «varios»?', 'Indefinido', ['Demostrativo', 'Numeral'], 'Cantidad imprecisa.'],
    ['«¡Qué manualidad tan bonita!»', '¿Qué determinante es «qué»?', 'Exclamativo', ['Interrogativo', 'Artículo'], 'Va en una exclamación.'],
    ['«¿Qué pegamento usas?»', '¿Qué determinante es «qué»?', 'Interrogativo', ['Exclamativo', 'Indefinido'], 'Va en una pregunta.'],
    ['«Vuestras tijeras»', '¿Qué determinante es «vuestras»?', 'Posesivo', ['Demostrativo', 'Indefinido'], 'Indica posesión.'],
    ['«Cinco cartulinas»', '¿Qué determinante es «cinco»?', 'Numeral cardinal', ['Ordinal', 'Indefinido'], 'Indica cantidad exacta.']
  ]],
  'Extranjerismos': ['Reconoce palabras de otras lenguas.', [
    ['«Hobby»', '¿Qué palabra española equivale?', 'Afición', ['Trabajo', 'Hambre'], 'Del inglés.'],
    ['«Pizza»', '¿De qué lengua procede?', 'Del italiano', ['Del francés', 'Del alemán'], 'Extranjerismo muy usado.'],
    ['«Chef»', '¿Qué significa?', 'Jefe de cocina', ['Camarero', 'Cliente'], 'Del francés.'],
    ['«Online»', '¿Qué expresión española equivale?', 'En línea', ['Fuera de casa', 'En papel'], 'Del inglés.'],
    ['¿Qué es un extranjerismo?', 'Elige la respuesta.', 'Una palabra tomada de otra lengua', ['Una palabra inventada', 'Una palabra muy antigua'], 'Préstamo léxico.'],
    ['«Fútbol» viene de «football».', '¿Qué ha ocurrido?', 'Se ha adaptado al español', ['Se ha eliminado', 'Se ha traducido al latín'], 'Extranjerismo adaptado.']
  ]]
})
languageTopic(5, 5, 'Pasatiempo formal', 'El informe · Tecnicismos y neologismos · Preposiciones, conjunciones e interjecciones.', [
  ['El informe', 'Texto formal y objetivo que presenta datos sobre un tema: título, introducción, desarrollo con datos (gráficos, tablas) y conclusiones.'],
  ['Tecnicismos y neologismos', 'Tecnicismos: palabras propias de una ciencia o profesión (fotosíntesis, software). Neologismos: palabras nuevas (tuitear, wifi).'],
  ['Palabras de enlace', 'Preposiciones (a, con, de, desde, hacia, para, por, sin…), conjunciones (y, o, pero, porque, aunque) e interjecciones (¡oh!, ¡ay!, ¡bravo!).']
], {
  'El informe': ['Comprende un informe.', [
    ['¿Cómo debe ser el lenguaje de un informe?', 'Elige la respuesta.', 'Formal y objetivo', ['Coloquial y con chistes', 'Poético'], 'Presenta datos.'],
    ['«El 70 % del alumnado prefiere el fútbol.»', '¿Qué aporta esta frase?', 'Un dato', ['Una opinión personal', 'Una rima'], 'Los informes usan datos.'],
    ['¿Dónde se resumen los resultados?', 'Elige la respuesta.', 'En las conclusiones', ['En el título', 'En la portada'], 'Al final del informe.'],
    ['Para mostrar datos de forma visual se usan…', 'Elige la respuesta.', 'Gráficos y tablas', ['Poemas', 'Chistes'], 'Facilitan la comprensión.'],
    ['«Creo que es lo más bonito del mundo.»', '¿Es adecuado en un informe?', 'No, es una opinión subjetiva', ['Sí, es un dato', 'Sí, es una conclusión'], 'Hay que ser objetivo.'],
    ['Antes de redactar un informe hay que…', 'Elige la respuesta.', 'Recoger y organizar información', ['Inventar los datos', 'Copiar otro informe'], 'Investigación.']
  ]],
  'Palabras técnicas y nuevas': ['Tecnicismos y neologismos.', [
    ['«Fotosíntesis»', '¿Qué tipo de palabra es?', 'Tecnicismo', ['Neologismo', 'Interjección'], 'Propia de la biología.'],
    ['«Tuitear»', '¿Qué tipo de palabra es?', 'Neologismo', ['Tecnicismo antiguo', 'Arcaísmo'], 'Palabra nueva.'],
    ['«Bisturí»', '¿De qué ámbito es este tecnicismo?', 'Medicina', ['Cocina', 'Deporte'], 'Instrumento de cirugía.'],
    ['«Hipotenusa»', '¿De qué ámbito es?', 'Matemáticas', ['Música', 'Historia'], 'Lado de un triángulo rectángulo.'],
    ['«Wifi»', '¿Qué tipo de palabra es?', 'Neologismo', ['Arcaísmo', 'Conjunción'], 'Surge con la tecnología.'],
    ['¿Qué es un neologismo?', 'Elige la respuesta.', 'Una palabra nueva en la lengua', ['Una palabra en desuso', 'Una palabra con tilde'], 'Neo = nuevo.']
  ]],
  'Palabras de enlace': ['Preposiciones, conjunciones e interjecciones.', [
    ['Viajó ___ Madrid ___ Murcia.', 'Elige las preposiciones.', 'desde… hasta', ['y… pero', '¡oh!… ¡ay!'], 'Indican origen y destino.'],
    ['No salió ___ llovía.', 'Elige la conjunción.', 'porque', ['hacia', '¡uf!'], 'Indica causa.'],
    ['¡Uf, qué calor!', '¿Qué es «¡uf!»?', 'Interjección', ['Conjunción', 'Preposición'], 'Expresa cansancio o alivio.'],
    ['Estudia mucho, ___ saca buenas notas.', 'Elige la conjunción.', 'y', ['sin', 'según'], 'Une con suma.'],
    ['¿Qué palabra es una preposición?', 'Elige la respuesta.', 'Mediante', ['Aunque', '¡Bravo!'], 'Pertenece a la lista de preposiciones.'],
    ['¿Qué palabra es una conjunción?', 'Elige la respuesta.', 'Aunque', ['Contra', '¡Ojalá!'], 'Expresa dificultad (concesiva).']
  ]]
})
languageTopic(5, 6, 'Aires de leyenda', 'El cuento, la leyenda y el mito · Los tiempos verbales · La raya y los dos puntos en los diálogos.', [
  ['Narraciones tradicionales', 'Cuento: historia breve inventada. Leyenda: relato sobre un lugar o personaje que mezcla realidad y fantasía. Mito: explica el origen del mundo o de fenómenos con dioses y héroes.'],
  ['Tiempos verbales', 'Presente (canto), pretérito perfecto simple (canté), imperfecto (cantaba), futuro (cantaré), condicional (cantaría)… En una narración hay que mantener los tiempos.'],
  ['Diálogos', 'Estilo directo con dos puntos y raya: El rey dijo: —Traedme la espada. O raya con verbo de habla: —Traedme la espada —dijo el rey.']
], {
  'Mito, leyenda o cuento': ['Distingue los relatos tradicionales.', [
    ['Explica cómo Prometeo dio el fuego a los humanos.', '¿Qué tipo de relato es?', 'Un mito', ['Una leyenda', 'Una noticia'], 'Con dioses y héroes que explican el origen de algo.'],
    ['Cuenta que en el Castillo de la Concepción vive el fantasma de una dama.', '¿Qué tipo de relato es?', 'Una leyenda', ['Un mito', 'Un informe'], 'Lugar real con elementos fantásticos.'],
    ['Un sastrecillo valiente vence a siete gigantes.', '¿Qué tipo de relato es?', 'Un cuento', ['Un mito', 'Una biografía'], 'Historia inventada.'],
    ['¿Qué tienen en común los tres?', 'Elige la respuesta.', 'Se transmitieron de generación en generación', ['Son noticias', 'Son siempre en verso'], 'Tradición oral.'],
    ['Zeus, Poseidón y Atenea aparecen en…', 'Elige la respuesta.', 'Los mitos griegos', ['Las fábulas de Esopo', 'Las noticias'], 'Mitología griega.'],
    ['La leyenda del Rey Arturo y la espada en la piedra', '¿Por qué es una leyenda?', 'Mezcla un personaje posiblemente real con hechos fantásticos', ['Porque es un informe científico', 'Porque es una receta'], 'Realidad y fantasía.']
  ]],
  'Tiempos verbales': ['Identifica y usa los tiempos.', [
    ['«Cantaba»', '¿Qué tiempo es?', 'Pretérito imperfecto', ['Presente', 'Futuro'], 'Acción pasada no terminada.'],
    ['«Cantaré»', '¿Qué tiempo es?', 'Futuro', ['Condicional', 'Pretérito'], 'Acción futura.'],
    ['«Cantaría»', '¿Qué tiempo es?', 'Condicional', ['Futuro', 'Presente'], 'Acción posible.'],
    ['«Ha cantado»', '¿Qué tiempo es?', 'Pretérito perfecto compuesto', ['Futuro', 'Imperfecto'], 'Forma compuesta con haber.'],
    ['«El dragón apareció y la princesa ___.»', 'Elige el verbo coherente.', 'huyó', ['huirá', 'huye mañana'], 'Mantener los tiempos del relato en pasado.'],
    ['«Érase una vez un rey que ___ tres hijas.»', 'Elige el verbo.', 'tenía', ['tendrá', 'tenga'], 'Imperfecto para describir en el pasado.']
  ]],
  'Diálogos de leyenda': ['Puntúa los diálogos con raya y dos puntos.', [
    ['Elige el diálogo bien escrito.', '', 'El mago gritó: —¡Abrid la puerta!', ['El mago gritó —¡Abrid la puerta!:', 'El mago gritó, ¡Abrid la puerta!'], 'Verbo de habla, dos puntos y raya.'],
    ['Elige el diálogo bien escrito.', '', '—Sígueme —susurró el hada.', ['Sígueme —susurró el hada—', '—Sígueme, susurró el hada.'], 'La raya separa al narrador.'],
    ['¿Qué signo va antes de reproducir lo que alguien dice tras «dijo»?', 'Elige la respuesta.', 'Dos puntos', ['Punto y coma', 'Coma'], 'Dijo: —…'],
    ['Reproducir las palabras exactas de un personaje es…', 'Elige la respuesta.', 'Estilo directo', ['Estilo indirecto', 'Monólogo interior'], 'Con raya o comillas.'],
    ['«El rey dijo que trajeran la espada.»', '¿Qué estilo es?', 'Indirecto', ['Directo', 'Teatral'], 'Se cuenta lo que dijo, sin raya.'],
    ['En el diálogo, después de la raya del narrador, si sigue hablando el personaje…', 'Elige la respuesta.', 'Se cierra el inciso con otra raya', ['Se pone un punto y aparte', 'No se pone nada'], '—Ven —dijo—. Es tarde.']
  ]]
})
languageTopic(5, 7, 'Voces del mundo', 'Las lenguas del mundo y de España · La comunicación y la lengua de signos · El punto y coma · Familias de palabras.', [
  ['Las lenguas', 'En el mundo se hablan unas 7000 lenguas. En España, el castellano es oficial en todo el país y el catalán, el gallego, el euskera y el valenciano son cooficiales en sus comunidades.'],
  ['Comunicación no verbal y signos', 'La lengua de signos española (LSE) es una lengua completa con su propia gramática.'],
  ['Punto y coma', 'Separa oraciones relacionadas o elementos largos de una enumeración: unos hablan inglés; otros, francés.'],
  ['Familias de palabras', 'Comparten el lexema: luz, lucero, lucir, deslucido.']
], {
  'Lenguas del mundo': ['Lenguas de España y del mundo.', [
    ['Lengua cooficial en Galicia', '¿Cuál es?', 'El gallego', ['El euskera', 'El catalán'], 'Galicia.'],
    ['Lengua cooficial en el País Vasco y Navarra', '¿Cuál es?', 'El euskera', ['El gallego', 'El portugués'], 'Su origen es muy antiguo.'],
    ['¿Cuál es la lengua con más hablantes nativos del mundo?', 'Elige la respuesta.', 'El chino mandarín', ['El francés', 'El italiano'], 'El español es la segunda.'],
    ['¿De qué lengua proceden el castellano, el gallego y el catalán?', 'Elige la respuesta.', 'Del latín', ['Del inglés', 'Del árabe'], 'Son lenguas romances.'],
    ['Lengua completa que usan muchas personas sordas en España', '¿Cuál es?', 'La lengua de signos española', ['El braille', 'El morse'], 'Tiene su propia gramática.'],
    ['Palabras como «almohada» o «aceite»', '¿De qué lengua proceden?', 'Del árabe', ['Del inglés', 'Del japonés'], 'Herencia de al-Ándalus.']
  ]],
  'Punto y coma y familias': ['Punto y coma y familias de palabras.', [
    ['Elige la oración bien puntuada.', '', 'Unos hablan inglés; otros, francés.', ['Unos hablan inglés, otros; francés.', 'Unos hablan; inglés otros, francés.'], 'Punto y coma entre las dos partes.'],
    ['Elige la oración bien puntuada.', '', 'Estaba cansado; aun así, siguió estudiando.', ['Estaba cansado aun así; siguió estudiando.', 'Estaba; cansado aun así siguió estudiando.'], 'Separa oraciones relacionadas.'],
    ['Luz, lucero, lucir…', '¿Qué palabra pertenece a la familia?', 'Luciérnaga', ['Lunes', 'Lugar'], 'Comparte el lexema.'],
    ['Mar, marino, marinero…', '¿Qué palabra NO pertenece?', 'Martillo', ['Marea', 'Submarino'], 'No deriva de mar.'],
    ['Las palabras de una familia comparten…', 'Elige la respuesta.', 'El lexema o raíz', ['La misma rima', 'El mismo número de letras'], 'Raíz común.'],
    ['Hablar, hablante, habladuría…', '¿Cuál es el lexema?', 'habl-', ['-ar', '-ante'], 'Parte que se repite.']
  ]],
  'Comunicación global': ['La comunicación y las exposiciones orales.', [
    ['Al grabar una exposición en vídeo hay que…', 'Elige la respuesta.', 'Hablar claro, mirar a la cámara y no leer todo', ['Hablar de espaldas', 'Leer sin levantar la vista'], 'Comunicación eficaz.'],
    ['Un gesto con el pulgar hacia arriba', '¿Qué tipo de comunicación es?', 'No verbal', ['Verbal escrita', 'Verbal oral'], 'Comunica sin palabras.'],
    ['Persona que traduce oralmente de una lengua a otra', '¿Cómo se llama?', 'Intérprete', ['Locutor', 'Editor'], 'Como en la ONU.'],
    ['Una persona que habla dos lenguas con soltura es…', 'Elige la respuesta.', 'Bilingüe', ['Monolingüe', 'Políglota de cuatro'], 'Bi = dos.'],
    ['¿Por qué es importante conocer otras lenguas?', 'Elige la respuesta.', 'Para comunicarnos y conocer otras culturas', ['No es importante', 'Para olvidar la nuestra'], 'Enriquece.'],
    ['Todas las lenguas son…', 'Elige la respuesta.', 'Igual de valiosas', ['Mejores unas que otras', 'Iguales en vocabulario'], 'Respeto lingüístico.']
  ]]
})
languageTopic(5, 8, 'Correspondencia entre tú y yo', 'La carta y el correo electrónico · Fórmulas de cortesía · Los pronombres · Abreviaturas y siglas.', [
  ['Carta y correo electrónico', 'La carta lleva lugar y fecha, saludo, cuerpo, despedida y firma. El correo electrónico tiene destinatario, asunto, saludo, cuerpo y despedida.'],
  ['Cortesía', 'Estimado/a, Querido/a, Un saludo cordial, Atentamente, Por favor, Gracias. Se adapta el tono a la persona destinataria.'],
  ['Pronombres', 'Personales (yo, tú, él, me, te, se, nos), demostrativos (este, ese, aquel), posesivos (mío, tuyo), indefinidos (alguien, nadie) e interrogativos (¿quién?).'],
  ['Abreviaturas y siglas', 'Abreviaturas: Sr., Dña., pág., etc. Siglas: ONU (Organización de las Naciones Unidas), DNI, ONG.']
], {
  'Querido destinatario': ['Carta y correo electrónico.', [
    ['En un correo electrónico, ¿qué resume en pocas palabras el tema?', 'Elige la respuesta.', 'El asunto', ['La firma', 'El adjunto'], 'Aparece en la bandeja de entrada.'],
    ['Escribes a la directora para pedir algo.', '¿Qué saludo es adecuado?', 'Estimada directora:', ['¡Hola, colega!', 'Ey, ¿qué pasa?'], 'Registro formal.'],
    ['Escribes a tu primo.', '¿Qué despedida es adecuada?', 'Un abrazo muy fuerte', ['Atentamente', 'Le saluda cordialmente'], 'Registro informal.'],
    ['Persona a la que va dirigida la carta', '¿Cómo se llama?', 'Destinatario', ['Remitente', 'Cartero'], 'El remitente la envía.'],
    ['Al enviar correos debemos…', 'Elige la respuesta.', 'No abrir archivos de desconocidos', ['Compartir contraseñas', 'Escribir en mayúsculas para gritar'], 'Seguridad en internet.'],
    ['¿Qué va al final de la carta, antes de la firma?', 'Elige la respuesta.', 'La despedida', ['El saludo', 'La fecha'], 'Cierra la carta.']
  ]],
  '¿Quién lo dice?': ['Clasifica los pronombres.', [
    ['«Nadie ha llamado.»', '¿Qué pronombre es «nadie»?', 'Indefinido', ['Personal', 'Demostrativo'], 'No se refiere a nadie concreto.'],
    ['«¿Quién ha escrito esta carta?»', '¿Qué pronombre es «quién»?', 'Interrogativo', ['Indefinido', 'Posesivo'], 'Pregunta.'],
    ['«Este sobre es mío.»', '¿Qué pronombre es «mío»?', 'Posesivo', ['Personal', 'Indefinido'], 'Indica posesión.'],
    ['«Te escribiré pronto.»', '¿Qué pronombre es «te»?', 'Personal', ['Posesivo', 'Demostrativo'], 'Segunda persona.'],
    ['«Quiero aquella.»', '¿Qué pronombre es «aquella»?', 'Demostrativo', ['Personal', 'Interrogativo'], 'Señala algo lejano.'],
    ['«Alguien dejó una postal.»', '¿Qué pronombre es «alguien»?', 'Indefinido', ['Personal', 'Exclamativo'], 'Persona no concreta.']
  ]],
  'Siglas y abreviaturas': ['Escribe con abreviaturas y siglas.', [
    ['ONU', '¿Qué significa?', 'Organización de las Naciones Unidas', ['Oficina Nacional Unida', 'Orquesta de Niños Unidos'], 'Sigla.'],
    ['DNI', '¿Qué significa?', 'Documento Nacional de Identidad', ['Dirección Nacional de Internet', 'Día Nacional de la Infancia'], 'Sigla muy usada.'],
    ['pág.', '¿Qué significa?', 'Página', ['Pagado', 'Paisaje'], 'Abreviatura.'],
    ['Dña.', '¿Qué significa?', 'Doña', ['Directora', 'Diseña'], 'Tratamiento de cortesía.'],
    ['¿En qué se diferencian siglas y abreviaturas?', 'Elige la respuesta.', 'Las siglas usan las iniciales de varias palabras', ['Las siglas llevan siempre punto', 'No hay diferencia'], 'Las abreviaturas acortan una palabra.'],
    ['ONG', '¿Qué significa?', 'Organización No Gubernamental', ['Oficina Nacional General', 'Orden de Niños Generosos'], 'Como Cruz Roja.']
  ]]
})
languageTopic(5, 9, 'Aplauso final', 'El teatro y la dramatización · Los paréntesis y las acotaciones · Sujeto y predicado.', [
  ['El guion teatral', 'Personajes, diálogos, acotaciones (entre paréntesis), actos y escenas. La dramatización es la representación de una historia.'],
  ['Los paréntesis', 'Encierran aclaraciones, acotaciones teatrales o datos complementarios: Cartagena (Murcia).'],
  ['Sujeto y predicado', 'Sujeto: de quién se habla; concuerda con el verbo. Predicado: lo que se dice del sujeto. El sujeto puede estar omitido (elíptico).']
], {
  'Guion teatral': ['Elementos del texto teatral.', [
    ['(La protagonista entra con una maleta.)', '¿Qué es?', 'Una acotación', ['Un diálogo', 'Un monólogo'], 'Indicación para los actores.'],
    ['Partes en que se divide una obra de teatro', '¿Cuáles son?', 'Actos y escenas', ['Capítulos y versos', 'Párrafos y estrofas'], 'Organización del teatro.'],
    ['La lista de personajes al inicio de la obra', '¿Cómo se llama?', 'Reparto o dramatis personae', ['Índice', 'Prólogo'], 'Presenta a los personajes.'],
    ['Representar una historia con gestos y diálogos', '¿Cómo se llama?', 'Dramatización', ['Narración', 'Exposición'], 'Teatro en el aula.'],
    ['¿Quién da vida a los personajes?', 'Elige la respuesta.', 'Actores y actrices', ['Lectores', 'Escritores solo'], 'Interpretan en escena.'],
    ['¿Qué parte de la obra no se dice en voz alta?', 'Elige la respuesta.', 'Las acotaciones', ['Los diálogos', 'Los monólogos'], 'Se leen para saber qué hacer.']
  ]],
  'Entre paréntesis': ['Usa bien los paréntesis.', [
    ['Elige la frase bien escrita.', '', 'Nací en Cartagena (Murcia).', ['Nací en Cartagena Murcia().', 'Nací (en Cartagena Murcia).'], 'El paréntesis añade un dato.'],
    ['¿Para qué sirven los paréntesis en el teatro?', 'Elige la respuesta.', 'Para las acotaciones', ['Para los títulos', 'Para las preguntas'], 'Indicaciones escénicas.'],
    ['«El Teatro Romano (siglo I a. C.) es precioso.»', '¿Qué aporta el paréntesis?', 'Una aclaración', ['El sujeto', 'Una pregunta'], 'Información complementaria.'],
    ['¿Qué signos se usan para las aclaraciones también?', 'Elige la respuesta.', 'Las rayas o las comas', ['Los signos de interrogación', 'El punto final'], 'Incisos.'],
    ['ANA: (Riéndose.) ¡No me lo puedo creer!', '¿Cómo dice Ana la frase?', 'Riéndose', ['Llorando', 'En silencio'], 'La acotación lo indica.'],
    ['Los paréntesis siempre van…', 'Elige la respuesta.', 'Por parejas: uno abre y otro cierra', ['Solos', 'Al final del texto'], '( … ).']
  ]],
  'Sujeto escondido': ['Sujeto expreso y omitido.', [
    ['Representamos la obra el viernes.', '¿Cuál es el sujeto?', 'Nosotros (omitido)', ['la obra', 'el viernes'], 'Sujeto elíptico.'],
    ['Aplaudió todo el público al final.', '¿Cuál es el sujeto?', 'todo el público', ['al final', 'aplaudió'], 'Va detrás del verbo.'],
    ['La directora y el apuntador revisan el guion.', '¿Cuál es el sujeto?', 'La directora y el apuntador', ['revisan el guion', 'el guion'], 'Sujeto compuesto.'],
    ['¿Cómo se encuentra el sujeto?', 'Elige la respuesta.', 'Preguntando ¿quién? al verbo', ['Buscando el adjetivo', 'Mirando la última palabra'], 'Y comprobando la concordancia.'],
    ['Elige la oración con concordancia correcta.', '', 'Los actores ensayan cada día.', ['Los actores ensaya cada día.', 'El actor ensayan cada día.'], 'Sujeto y verbo en plural.'],
    ['El núcleo del predicado es…', 'Elige la respuesta.', 'El verbo', ['El sujeto', 'El determinante'], 'Predicado verbal.']
  ]]
})

// ---------- 6.º de Primaria ----------
languageTopic(6, 1, '¡Manos a la obra!', 'El texto expositivo y la exposición oral · Conectores de contraste y explicación · Preposiciones, conjunciones e interjecciones.', [
  ['Texto expositivo', 'Explica un tema de forma objetiva y ordenada: introducción, desarrollo y conclusión. Puede incluir esquemas, imágenes y ejemplos.'],
  ['Conectores', 'Explicación: es decir, o sea, por ejemplo. Contraste: sin embargo, no obstante, en cambio, por el contrario.'],
  ['Palabras invariables', 'Preposiciones, conjunciones e interjecciones no cambian de forma.']
], {
  'Expón con orden': ['El texto expositivo y la exposición oral.', [
    ['¿Qué intención tiene un texto expositivo?', 'Elige la respuesta.', 'Informar y explicar', ['Convencer', 'Emocionar con rimas'], 'Transmite conocimientos.'],
    ['¿Qué parte presenta el tema?', 'Elige la respuesta.', 'La introducción', ['La conclusión', 'El índice'], 'Despierta el interés.'],
    ['¿Qué parte resume las ideas principales?', 'Elige la respuesta.', 'La conclusión', ['El desarrollo', 'El título'], 'Cierra el texto.'],
    ['En una exposición oral conviene…', 'Elige la respuesta.', 'Apoyarse en un guion o esquema', ['Leer todo de corrido', 'Improvisar sin preparar'], 'Ayuda a ordenar.'],
    ['¿Qué lenguaje usa un texto expositivo?', 'Elige la respuesta.', 'Claro, preciso y objetivo', ['Lleno de opiniones', 'Poético'], 'Sin valoraciones personales.'],
    ['Un artículo de enciclopedia sobre volcanes es…', 'Elige la respuesta.', 'Un texto expositivo', ['Un texto narrativo', 'Un poema'], 'Explica un tema.']
  ]],
  'Sin embargo, es decir': ['Conectores de contraste y explicación.', [
    ['«Es un ave; ___, no vuela.»', 'Elige el conector.', 'sin embargo', ['es decir', 'por ejemplo'], 'Contraste.'],
    ['«Es un anfibio, ___, vive en el agua y en la tierra.»', 'Elige el conector.', 'es decir', ['en cambio', 'no obstante'], 'Explicación.'],
    ['«El norte es lluvioso; el sur, ___, es seco.»', 'Elige el conector.', 'en cambio', ['o sea', 'por ejemplo'], 'Contraste entre dos ideas.'],
    ['«Hay muchos planetas; ___, Marte y Júpiter.»', 'Elige el conector.', 'por ejemplo', ['sin embargo', 'no obstante'], 'Ejemplificación.'],
    ['¿Qué conector es de contraste?', 'Elige la respuesta.', 'No obstante', ['O sea', 'Es decir'], 'Oposición.'],
    ['¿Qué conector es de explicación?', 'Elige la respuesta.', 'O sea', ['En cambio', 'Sin embargo'], 'Aclara lo dicho.']
  ]],
  'Palabras invariables': ['Preposiciones, conjunciones e interjecciones.', [
    ['«Trabajó ___ descanso toda la tarde.»', 'Elige la preposición.', 'sin', ['pero', '¡oh!'], 'Indica ausencia.'],
    ['«¿Vienes ___ te quedas?»', 'Elige la conjunción.', 'o', ['hacia', 'tras'], 'Disyuntiva.'],
    ['«¡Ojalá apruebe!»', '¿Qué es «¡ojalá!»?', 'Interjección', ['Preposición', 'Conjunción'], 'Expresa deseo.'],
    ['«Llegó tarde ___ había atasco.»', 'Elige la conjunción.', 'porque', ['ante', 'según'], 'Causal.'],
    ['¿Qué tienen en común estas clases de palabras?', 'Elige la respuesta.', 'No varían de género ni número', ['Siempre llevan tilde', 'Son verbos'], 'Son invariables.'],
    ['«Lo hizo ___ las normas.»', 'Elige la preposición.', 'según', ['pero', 'ni'], 'Indica conformidad.']
  ]]
})
languageTopic(6, 2, 'Idiomas de etiqueta', 'El blog y la página web · Mecanismos de cohesión · Extranjerismos, neologismos y arcaísmos · Uso de b y v.', [
  ['Blog y web', 'Un blog publica entradas con fecha, ordenadas de la más reciente a la más antigua; permite comentarios. Una página web organiza la información en secciones con enlaces.'],
  ['Cohesión', 'Sinónimos, pronombres y conectores evitan repeticiones y unen el texto.'],
  ['Origen de las palabras', 'Extranjerismos (de otras lenguas: «selfie»), neologismos (palabras nuevas: «bloguero») y arcaísmos (palabras antiguas en desuso: «aqueste», «maguer»).'],
  ['B y V', 'Se escriben con b: los verbos acabados en -bir (escribir; excepto hervir, servir, vivir), el pretérito imperfecto en -aba, y delante de consonante (blanco, brazo). Con v: después de n (invierno), los adjetivos en -avo, -ave, -ivo (bravo, suave, activo).']
], {
  '¿B o V?': ['Aplica las normas de b y v.', [
    ['Verbo que significa «poner por escrito»', 'Elige la palabra bien escrita.', 'escribir', ['escrivir', 'eskribir'], 'Los verbos en -bir se escriben con b.'],
    ['Estación más fría del año', 'Elige la palabra bien escrita.', 'invierno', ['imbierno', 'inbierno'], 'Después de n se escribe v.'],
    ['Pretérito imperfecto de cantar', 'Elige la palabra bien escrita.', 'cantaba', ['cantava', 'cantaua'], 'El imperfecto en -aba lleva b.'],
    ['Adjetivo: que tiene mucha actividad', 'Elige la palabra bien escrita.', 'activo', ['actibo', 'actiivo'], 'Los adjetivos en -ivo llevan v.'],
    ['Parte del cuerpo entre el hombro y la mano', 'Elige la palabra bien escrita.', 'brazo', ['vrazo', 'braso'], 'Delante de consonante se escribe b.'],
    ['Calentar el agua hasta que hace burbujas', 'Elige la palabra bien escrita.', 'hervir', ['herbir', 'ervir'], 'Excepción: hervir, servir y vivir llevan v.']
  ]],
  'Palabras viajeras': ['Extranjerismos, neologismos y arcaísmos.', [
    ['«Selfie»', '¿Qué tipo de palabra es?', 'Extranjerismo', ['Arcaísmo', 'Tecnicismo antiguo'], 'Viene del inglés.'],
    ['«Bloguero»', '¿Qué tipo de palabra es?', 'Neologismo', ['Arcaísmo', 'Interjección'], 'Palabra nueva formada en español.'],
    ['«Maguer» (aunque)', '¿Qué tipo de palabra es?', 'Arcaísmo', ['Neologismo', 'Extranjerismo'], 'Palabra antigua en desuso.'],
    ['«Ballet»', '¿De qué lengua procede?', 'Del francés', ['Del inglés', 'Del árabe'], 'Extranjerismo.'],
    ['¿Qué es un arcaísmo?', 'Elige la respuesta.', 'Una palabra antigua que ya casi no se usa', ['Una palabra recién creada', 'Una palabra extranjera'], 'Arcaico = antiguo.'],
    ['«Spoiler» se puede decir en español…', 'Elige la respuesta.', 'Destripe o revelación', ['Bocadillo', 'Ordenador'], 'Alternativa en español.']
  ]],
  'Mi blog': ['El blog, la web y la cohesión.', [
    ['¿Cómo se ordenan las entradas de un blog?', 'Elige la respuesta.', 'De la más reciente a la más antigua', ['Por orden alfabético', 'Al azar'], 'Cronología inversa.'],
    ['Texto en una página web que te lleva a otra página', '¿Cómo se llama?', 'Enlace o hipervínculo', ['Pie de foto', 'Título'], 'Se pulsa para navegar.'],
    ['«Leo un libro. El libro es divertido.» ¿Cómo evitas repetir?', 'Elige la mejor opción.', 'Leo un libro. Es divertido.', ['Leo un libro. Libro libro es divertido.', 'Leo un libro. El libro el libro es divertido.'], 'Elipsis o pronombres: cohesión.'],
    ['Al comentar en un blog debemos…', 'Elige la respuesta.', 'Ser respetuosos', ['Insultar', 'Escribir datos personales'], 'Netiqueta.'],
    ['Normas de buena educación en internet', '¿Cómo se llaman?', 'Netiqueta', ['Etiqueta HTML', 'Contraseña'], 'De ahí el título del tema.'],
    ['Usar sinónimos para no repetir palabras', '¿Qué mecanismo es?', 'De cohesión', ['De rima', 'De acentuación'], 'Une el texto.']
  ]]
})
languageTopic(6, 3, 'Fauna en verso', 'La lírica y sus recursos · Poemas estróficos y no estróficos · Palabras polisémicas, homógrafas y homónimas · Nombre, adjetivo y determinante.', [
  ['La lírica', 'Expresa sentimientos. Los poemas estróficos se organizan en estrofas fijas (pareado, terceto, cuarteto, soneto); los no estróficos, en series de versos (romance, silva).'],
  ['Recursos literarios', 'Comparación, metáfora, personificación, hipérbole, anáfora (repetición al inicio de versos) y aliteración (repetición de sonidos).'],
  ['Homónimas', 'Se pronuncian igual. Homógrafas: se escriben igual (vino de venir / vino bebida). Homófonas: se escriben distinto (hola / ola).']
], {
  'Recursos poéticos': ['Identifica los recursos literarios.', [
    ['«Verde que te quiero verde. / Verde viento. Verdes ramas.»', '¿Qué recurso destaca?', 'Anáfora', ['Hipérbole', 'Comparación'], 'Repetición al principio (Lorca).'],
    ['«El ruido con que rueda la ronca tempestad»', '¿Qué recurso es?', 'Aliteración', ['Metáfora', 'Anáfora'], 'Repetición del sonido r (Zorrilla).'],
    ['«El búho, sabio y solemne, nos mira desde la rama.»', '¿Qué recurso es?', 'Personificación', ['Aliteración', 'Hipérbole'], 'Rasgos humanos a un animal.'],
    ['«Su pelaje era oro.»', '¿Qué recurso es?', 'Metáfora', ['Comparación', 'Anáfora'], 'Identificación sin «como».'],
    ['«Corre como el viento.»', '¿Qué recurso es?', 'Comparación', ['Metáfora', 'Personificación'], 'Usa «como».'],
    ['Poema de 14 versos en dos cuartetos y dos tercetos', '¿Cómo se llama?', 'Soneto', ['Romance', 'Pareado'], 'Poema estrófico.']
  ]],
  'Palabras gemelas': ['Polisémicas, homógrafas y homófonas.', [
    ['Vino (de venir) / vino (bebida)', '¿Qué tipo de palabras son?', 'Homógrafas', ['Homófonas', 'Antónimas'], 'Se escriben igual, significan cosas distintas.'],
    ['Hola / ola', '¿Qué tipo de palabras son?', 'Homófonas', ['Homógrafas', 'Sinónimas'], 'Suenan igual, se escriben distinto.'],
    ['Tuvo (de tener) / tubo (cilindro)', '¿Qué tipo de palabras son?', 'Homófonas', ['Homógrafas', 'Polisémicas'], 'Distinta escritura.'],
    ['Pico (de ave, de montaña, herramienta)', '¿Qué tipo de palabra es?', 'Polisémica', ['Homófona', 'Monosémica'], 'Significados relacionados.'],
    ['Haya (árbol) / haya (de haber)', '¿Qué tipo de palabras son?', 'Homógrafas', ['Homófonas', 'Antónimas'], 'Misma escritura.'],
    ['«Echo» (de echar) / «hecho» (de hacer)', '¿Qué tipo de palabras son?', 'Homófonas', ['Homógrafas', 'Sinónimas'], 'Ojo a la h.']
  ]],
  'Nombre, adjetivo y determinante': ['Analiza el grupo nominal.', [
    ['«Aquellos pájaros azules»', '¿Cuál es el núcleo?', 'pájaros', ['aquellos', 'azules'], 'El núcleo es el nombre.'],
    ['«Mi gata traviesa»', '¿Qué función tiene «traviesa»?', 'Complemento del nombre (adjetivo)', ['Determinante', 'Núcleo'], 'Adjetivo que acompaña al nombre.'],
    ['«Dos lobos grises»', '¿Qué clase de palabra es «dos»?', 'Determinante numeral', ['Adjetivo', 'Pronombre'], 'Acompaña al nombre.'],
    ['Elige la concordancia correcta.', '', 'Unas ballenas enormes', ['Unas ballenas enorme', 'Una ballenas enormes'], 'Género y número.'],
    ['«Lealtad»', '¿Qué tipo de nombre es?', 'Abstracto', ['Concreto', 'Propio'], 'No se percibe con los sentidos.'],
    ['«Manada»', '¿Qué tipo de nombre es?', 'Colectivo', ['Individual', 'Propio'], 'Conjunto de animales.']
  ]]
})
languageTopic(6, 4, 'Contaminación en el punto de mira', 'Los textos periodísticos: noticia y reportaje · Signos de interrogación y exclamación · El texto y las oraciones.', [
  ['Géneros periodísticos', 'Informativos: noticia (hecho reciente) y reportaje (tema en profundidad, con entrevistas y datos). De opinión: artículo de opinión, editorial, columna.'],
  ['Interrogación y exclamación', 'En español se abren y se cierran: ¿…? ¡…! Pueden ir en medio de la oración: Si llueve, ¿vendrás?'],
  ['El texto', 'Unidad de comunicación con coherencia (ideas relacionadas), cohesión (bien unidas) y adecuación (adaptado a la situación).']
], {
  'Periodistas en acción': ['Noticia, reportaje y opinión.', [
    ['Texto que investiga a fondo la contaminación del Mar Menor con entrevistas y datos', '¿Qué género es?', 'Reportaje', ['Noticia breve', 'Poema'], 'Profundiza en un tema.'],
    ['«Ayer se recogieron 2 toneladas de plástico en la playa de El Portús.»', '¿Qué género es?', 'Noticia', ['Editorial', 'Columna de opinión'], 'Hecho reciente.'],
    ['Texto en el que el periódico da su opinión sin firma', '¿Cómo se llama?', 'Editorial', ['Reportaje', 'Crónica deportiva'], 'Opinión del medio.'],
    ['¿Qué distingue la noticia del artículo de opinión?', 'Elige la respuesta.', 'La noticia informa con objetividad', ['La noticia siempre es más larga', 'El artículo no tiene título'], 'La opinión valora.'],
    ['En una noticia oral, el periodista debe…', 'Elige la respuesta.', 'Hablar con claridad y entonación adecuada', ['Gritar', 'Leer muy rápido'], 'Comunicación oral.'],
    ['¿Qué parte del reportaje atrae al lector al empezar?', 'Elige la respuesta.', 'La entrada o introducción', ['El pie de página', 'El índice'], 'Engancha al lector.']
  ]],
  '¿Pregunta o exclamación?': ['Usa bien ¿? y ¡!.', [
    ['Elige la oración bien escrita.', '', 'Si reciclamos, ¿ayudaremos al planeta?', ['¿Si reciclamos, ayudaremos al planeta?', 'Si reciclamos, ayudaremos al planeta?'], 'La pregunta empieza donde empieza la interrogación.'],
    ['Elige la oración bien escrita.', '', '¡Qué playa tan limpia!', ['Qué playa tan limpia!', '¡Qué playa tan limpia.'], 'Se abre y se cierra.'],
    ['Después del signo de cierre ¿? o ¡! se puede poner…', 'Elige la respuesta.', 'Coma o punto y coma, pero no punto', ['Siempre punto', 'Nada nunca'], 'El signo de cierre ya hace de punto.'],
    ['Elige la oración bien escrita.', '', '¿Cuándo empieza la campaña?', ['¿Cuando empieza la campaña?', 'Cuándo empieza la campaña?'], 'Cuándo lleva tilde en preguntas.'],
    ['«Qué» lleva tilde cuando…', 'Elige la respuesta.', 'Es interrogativo o exclamativo', ['Siempre', 'Nunca'], '¿Qué haces? / Dice que viene.'],
    ['¿Qué signos de puntuación son propios del español y no del inglés?', 'Elige la respuesta.', 'Los de apertura ¿ ¡', ['La coma', 'El punto'], 'Particularidad del español.']
  ]],
  'Coherencia y cohesión': ['Propiedades del texto.', [
    ['Un texto que habla del plástico y de repente de recetas sin relación', '¿Qué le falta?', 'Coherencia', ['Rima', 'Tilde'], 'Las ideas deben estar relacionadas.'],
    ['Un texto sin conectores ni pronombres, con palabras repetidas', '¿Qué le falta?', 'Cohesión', ['Título', 'Adecuación'], 'Hace falta unir las ideas.'],
    ['Escribir a la alcaldesa con palabrotas', '¿Qué propiedad falla?', 'Adecuación', ['Coherencia', 'Ortografía'], 'No se adapta a la situación.'],
    ['«Los océanos están contaminados. Por eso debemos reducir plásticos.»', '¿Qué elemento da cohesión?', 'Por eso', ['océanos', 'debemos'], 'Conector de consecuencia.'],
    ['¿Qué es un párrafo?', 'Elige la respuesta.', 'Un conjunto de oraciones sobre una misma idea', ['Una sola palabra', 'Un verso'], 'Se separa con punto y aparte.'],
    ['Las oraciones de un texto deben…', 'Elige la respuesta.', 'Seguir un orden lógico', ['Estar desordenadas', 'Repetir siempre lo mismo'], 'Coherencia.']
  ]]
})
languageTopic(6, 5, 'Una vida en palabras', 'La biografía y la autobiografía · La descripción de personas · Punto, coma y punto y coma · Los verbos.', [
  ['Biografía y autobiografía', 'La biografía cuenta la vida de una persona en tercera persona. La autobiografía la escribe la propia persona, en primera persona. Siguen un orden cronológico.'],
  ['Describir personas', 'Prosopografía (rasgos físicos), etopeya (carácter) y retrato (ambos).'],
  ['Puntuación', 'Punto: separa oraciones. Coma: enumeraciones, vocativos, incisos. Punto y coma: oraciones relacionadas o enumeraciones complejas.'],
  ['El verbo', 'Formas personales e impersonales (infinitivo, gerundio, participio). Modos indicativo, subjuntivo e imperativo.']
], {
  'Vidas contadas': ['Biografía y autobiografía.', [
    ['«Nací en Petilla de Aragón en 1852…»', '¿Qué es?', 'Una autobiografía', ['Una biografía', 'Una noticia'], 'Primera persona.'],
    ['«Santiago Ramón y Cajal nació en 1852…»', '¿Qué es?', 'Una biografía', ['Una autobiografía', 'Un poema'], 'Tercera persona.'],
    ['¿En qué orden se cuentan los hechos?', 'Elige la respuesta.', 'Cronológico', ['Al azar', 'Del final al principio siempre'], 'Del nacimiento en adelante.'],
    ['Descripción del carácter de una persona', '¿Cómo se llama?', 'Etopeya', ['Prosopografía', 'Caricatura'], 'Rasgos psicológicos.'],
    ['Descripción de los rasgos físicos', '¿Cómo se llama?', 'Prosopografía', ['Etopeya', 'Topografía'], 'Aspecto físico.'],
    ['Descripción de rasgos físicos y de carácter juntos', '¿Cómo se llama?', 'Retrato', ['Etopeya', 'Biografía'], 'Ambos aspectos.']
  ]],
  'Puntúa la vida': ['Punto, coma y punto y coma.', [
    ['Elige la oración bien puntuada.', '', 'Lucía, ven aquí.', ['Lucía ven aquí.', 'Lucía; ven aquí.'], 'Coma de vocativo.'],
    ['Elige la oración bien puntuada.', '', 'Clara Campoamor, abogada y política, defendió el voto femenino.', ['Clara Campoamor abogada y política, defendió el voto femenino.', 'Clara Campoamor, abogada y política defendió el voto femenino.'], 'El inciso va entre comas.'],
    ['Elige la oración bien puntuada.', '', 'Estudió Derecho; después, se dedicó a la política.', ['Estudió Derecho después; se dedicó a la política.', 'Estudió; Derecho después se dedicó a la política.'], 'Punto y coma entre oraciones relacionadas.'],
    ['La coma NO se pone…', 'Elige la respuesta.', 'Entre el sujeto y el verbo', ['En las enumeraciones', 'En los vocativos'], 'Error frecuente.'],
    ['Elige la oración bien puntuada.', '', 'Le gustaban la música, el cine y la lectura.', ['Le gustaban la música el cine, y la lectura.', 'Le gustaban, la música, el cine y la lectura.'], 'Enumeración.'],
    ['Después del punto y coma se escribe…', 'Elige la respuesta.', 'Minúscula', ['Mayúscula', 'Siempre un número'], 'No es un punto.']
  ]],
  'Formas del verbo': ['Formas personales, no personales y modos.', [
    ['«Escribiendo»', '¿Qué forma es?', 'Gerundio', ['Participio', 'Infinitivo'], 'Termina en -ando/-iendo.'],
    ['«Escrito»', '¿Qué forma es?', 'Participio', ['Gerundio', 'Infinitivo'], 'Participio irregular.'],
    ['«Ojalá vengas»', '¿En qué modo está «vengas»?', 'Subjuntivo', ['Indicativo', 'Imperativo'], 'Expresa deseo.'],
    ['«¡Escucha!»', '¿En qué modo está?', 'Imperativo', ['Subjuntivo', 'Indicativo'], 'Expresa orden.'],
    ['«Nació en 1888.»', '¿En qué modo está?', 'Indicativo', ['Subjuntivo', 'Imperativo'], 'Hecho real.'],
    ['Infinitivo, gerundio y participio son formas…', 'Elige la respuesta.', 'No personales', ['Personales', 'Del modo subjuntivo'], 'No indican persona.']
  ]]
})
languageTopic(6, 6, 'Historias poderosas', 'Los géneros narrativos y la novela · Ficción y realidad · Elementos de la narración.', [
  ['Géneros narrativos', 'Cuento, novela, leyenda, mito, fábula, crónica. La novela es extensa, con varios personajes y tramas.'],
  ['Ficción y no ficción', 'Ficción: hechos inventados (novela de aventuras). No ficción: hechos reales (biografía, crónica, diario de viaje).'],
  ['Elementos', 'Narrador (primera o tercera persona; protagonista, testigo u omnisciente), personajes, tiempo, espacio y acción (planteamiento, nudo, desenlace).']
], {
  'El narrador': ['Tipos de narrador.', [
    ['«Yo nunca había visto el mar hasta aquel verano.»', '¿Qué narrador es?', 'Protagonista, en primera persona', ['Omnisciente', 'Testigo en tercera persona'], 'Cuenta su propia historia.'],
    ['«Ana pensaba en su abuelo mientras Luis temía perderse.»', '¿Qué narrador es?', 'Omnisciente', ['Protagonista', 'Testigo'], 'Conoce lo que piensan todos.'],
    ['«Vi a mi vecino salir corriendo con una caja.»', '¿Qué narrador es?', 'Testigo', ['Omnisciente', 'Protagonista'], 'Cuenta lo que ve.'],
    ['¿Dónde y cuándo ocurre una historia?', 'Elige la respuesta.', 'Espacio y tiempo', ['Narrador y personajes', 'Nudo y desenlace'], 'Elementos de la narración.'],
    ['El momento de máxima tensión de la historia', '¿En qué parte está?', 'En el nudo', ['En el planteamiento', 'En el título'], 'Clímax.'],
    ['El personaje que se opone al protagonista', '¿Cómo se llama?', 'Antagonista', ['Narrador', 'Secundario neutral'], 'El «malo» de la historia.']
  ]],
  '¿Ficción o realidad?': ['Distingue ficción y no ficción.', [
    ['Una novela sobre un niño mago', '¿Es ficción o no ficción?', 'Ficción', ['No ficción', 'Noticia'], 'Hechos inventados.'],
    ['El diario de Ana Frank', '¿Es ficción o no ficción?', 'No ficción', ['Ficción', 'Mito'], 'Hechos reales.'],
    ['La biografía de Marie Curie', '¿Es ficción o no ficción?', 'No ficción', ['Ficción', 'Fábula'], 'Cuenta una vida real.'],
    ['Una crónica de un partido de fútbol', '¿Es ficción o no ficción?', 'No ficción', ['Ficción', 'Leyenda'], 'Relato periodístico de hechos reales.'],
    ['Una novela histórica…', 'Elige la respuesta.', 'Mezcla hechos históricos con personajes inventados', ['Es siempre verdad', 'No tiene personajes'], 'Ficción basada en historia.'],
    ['Don Quijote de la Mancha es…', 'Elige la respuesta.', 'Una novela', ['Una biografía', 'Un informe'], 'La novela más famosa en español.']
  ]],
  'Ordena la historia': ['Estructura y coherencia narrativa.', [
    ['A) El dragón despertó. B) Había una vez un pueblo tranquilo. C) Los vecinos lo calmaron con música.', '¿Cuál es el orden correcto?', 'B, A, C', ['A, B, C', 'C, A, B'], 'Planteamiento, nudo, desenlace.'],
    ['¿Qué conector usarías para contar algo que ocurrió después?', 'Elige la respuesta.', 'Al día siguiente', ['Sin embargo', 'Por ejemplo'], 'Conector temporal.'],
    ['«De repente, se apagaron las luces.»', '¿Qué parte de la narración suele iniciar?', 'El nudo', ['El planteamiento', 'El final'], 'Introduce el conflicto.'],
    ['Volver atrás en el tiempo dentro de una historia', '¿Cómo se llama?', 'Analepsis o flashback', ['Desenlace', 'Diálogo'], 'Recurso narrativo.'],
    ['Una novela se divide normalmente en…', 'Elige la respuesta.', 'Capítulos', ['Estrofas', 'Actos'], 'Partes de la novela.'],
    ['Un final que deja la historia sin cerrar', '¿Cómo se llama?', 'Final abierto', ['Final feliz', 'Moraleja'], 'El lector imagina qué pasa.']
  ]]
})
languageTopic(6, 7, 'Lo que esconden los gestos', 'El texto argumentativo y el debate · Tabú y eufemismo · Oración activa y pasiva.', [
  ['Argumentar', 'El texto argumentativo defiende una opinión (tesis) con argumentos (datos, ejemplos, citas de expertos) y termina con una conclusión.'],
  ['El debate', 'Intercambio de opiniones con un moderador. Se respetan los turnos, se escucha y se argumenta sin descalificar.'],
  ['Tabú y eufemismo', 'Palabra tabú: se evita por resultar desagradable u ofensiva. Eufemismo: palabra suave que la sustituye («nos dejó» en lugar de «murió»).'],
  ['Activa y pasiva', 'Activa: el sujeto realiza la acción (Cervantes escribió el Quijote). Pasiva: el sujeto la recibe (El Quijote fue escrito por Cervantes).']
], {
  'Argumenta': ['Tesis, argumentos y debate.', [
    ['«Los móviles no deberían usarse en clase.»', '¿Qué es?', 'La tesis', ['Un argumento', 'La conclusión final'], 'La opinión que se defiende.'],
    ['«Según un estudio, distraen a 7 de cada 10 alumnos.»', '¿Qué tipo de argumento es?', 'De datos', ['De autoridad', 'Personal'], 'Usa cifras.'],
    ['«El pediatra Luis Gómez recomienda menos pantallas.»', '¿Qué tipo de argumento es?', 'De autoridad', ['De datos', 'De ejemplo'], 'Cita a un experto.'],
    ['Persona que da el turno de palabra en un debate', '¿Cómo se llama?', 'Moderador', ['Ponente', 'Público'], 'Organiza el debate.'],
    ['En un debate, ¿qué actitud es correcta?', 'Elige la respuesta.', 'Escuchar y responder con argumentos', ['Interrumpir y gritar', 'Insultar al contrario'], 'Respeto.'],
    ['El gesto de cruzar los brazos mientras alguien habla puede transmitir…', 'Elige la respuesta.', 'Desacuerdo o cierre', ['Alegría', 'Hambre'], 'Lenguaje no verbal.']
  ]],
  'Palabras suaves': ['Tabú y eufemismo.', [
    ['«Pasó a mejor vida» en lugar de «murió»', '¿Qué es?', 'Un eufemismo', ['Una palabra tabú', 'Una hipérbole'], 'Suaviza la expresión.'],
    ['«Persona mayor» en lugar de «viejo»', '¿Qué es?', 'Un eufemismo', ['Un arcaísmo', 'Un tecnicismo'], 'Más respetuoso.'],
    ['¿Por qué se usan los eufemismos?', 'Elige la respuesta.', 'Para no ofender ni resultar desagradable', ['Para mentir', 'Para alargar el texto'], 'Delicadeza.'],
    ['Una palabra que se evita por resultar ofensiva', '¿Cómo se llama?', 'Tabú', ['Eufemismo', 'Neologismo'], 'Palabra que se evita.'],
    ['«Ir al servicio» en lugar de otras expresiones', '¿Qué es?', 'Un eufemismo', ['Una metáfora poética', 'Una sigla'], 'Uso cotidiano.'],
    ['«Persona con discapacidad» es…', 'Elige la respuesta.', 'Una expresión respetuosa', ['Un insulto', 'Un arcaísmo'], 'Lenguaje inclusivo y respetuoso.']
  ]],
  'Activa o pasiva': ['Transforma oraciones.', [
    ['«La alcaldesa inauguró el parque.»', '¿Activa o pasiva?', 'Activa', ['Pasiva', 'Impersonal'], 'El sujeto realiza la acción.'],
    ['«El parque fue inaugurado por la alcaldesa.»', '¿Activa o pasiva?', 'Pasiva', ['Activa', 'Exclamativa'], 'Ser + participio.'],
    ['Pasa a pasiva: «Los alumnos plantaron los árboles.»', 'Elige la respuesta.', 'Los árboles fueron plantados por los alumnos.', ['Los alumnos fueron plantados por los árboles.', 'Los árboles plantaron a los alumnos.'], 'El complemento pasa a sujeto.'],
    ['En la oración pasiva, quien realiza la acción es…', 'Elige la respuesta.', 'El complemento agente', ['El sujeto', 'El núcleo'], 'Introducido por «por».'],
    ['¿Qué verbo forma la pasiva?', 'Elige la respuesta.', 'Ser + participio', ['Estar + gerundio', 'Haber + infinitivo'], 'Fue construido.'],
    ['«La carta fue escrita por Lola.» ¿Cuál es el sujeto?', 'Elige la respuesta.', 'La carta', ['Lola', 'escrita'], 'Sujeto paciente.']
  ]]
})
languageTopic(6, 8, 'Entretenimiento a prueba', 'La reseña oral y escrita · Sinónimos y antónimos · Uso de g y j · La pronunciación.', [
  ['La reseña', 'Presenta y valora una obra (libro, película, videojuego): ficha (título, autor), resumen sin desvelar el final y opinión argumentada.'],
  ['Sinónimos y antónimos', 'Sinónimos: significado parecido (divertido / entretenido). Antónimos: contrario (aburrido / divertido).'],
  ['G y J', 'Con g: palabras con gen (gente, origen, excepto ajeno, comején), verbos en -ger, -gir (coger, elegir; excepto tejer, crujir). Con j: palabras acabadas en -aje, -eje (garaje, hereje), -jería (relojería) y los verbos que no la tienen en el infinitivo (dije, traje).']
], {
  'Mi reseña': ['Comprende y escribe reseñas.', [
    ['¿Qué intención tiene una reseña?', 'Elige la respuesta.', 'Presentar y valorar una obra', ['Contar el final siempre', 'Vender entradas'], 'Informa y opina.'],
    ['Al resumir una película en una reseña…', 'Elige la respuesta.', 'No se desvela el final', ['Se cuenta el final con detalle', 'No se dice de qué trata'], 'Evitar spoilers.'],
    ['«Me encantó porque los personajes son muy reales.»', '¿Qué parte de la reseña es?', 'La valoración argumentada', ['La ficha técnica', 'El resumen'], 'Opinión con razones.'],
    ['Título, autor, editorial y año', '¿Qué parte es?', 'La ficha técnica', ['La opinión', 'La conclusión'], 'Datos de la obra.'],
    ['En una reseña oral es importante…', 'Elige la respuesta.', 'Pronunciar con claridad y mirar al público', ['Hablar muy bajo', 'Leer sin pausas'], 'Buena dicción.'],
    ['Las estrellas que acompañan a una reseña sirven para…', 'Elige la respuesta.', 'Puntuar la obra', ['Decorar', 'Indicar el precio'], 'Valoración rápida.']
  ]],
  'Sinónimos y contrarios': ['Sinónimos y antónimos.', [
    ['Divertido', '¿Qué sinónimo es correcto?', 'Entretenido', ['Aburrido', 'Triste'], 'Significado parecido.'],
    ['Emocionante', '¿Qué antónimo es correcto?', 'Aburrido', ['Apasionante', 'Intenso'], 'Significado contrario.'],
    ['Comenzar', '¿Qué sinónimo es correcto?', 'Iniciar', ['Terminar', 'Pausar'], 'Significado parecido.'],
    ['Valiente', '¿Qué antónimo es correcto?', 'Cobarde', ['Audaz', 'Heroico'], 'Contrario.'],
    ['Feliz / infeliz', '¿Cómo se forma el antónimo?', 'Con un prefijo', ['Con un sufijo', 'Con otra palabra distinta'], 'In- niega.'],
    ['Usar sinónimos en un texto sirve para…', 'Elige la respuesta.', 'Evitar repeticiones', ['Alargar el texto sin sentido', 'Cambiar el tema'], 'Mejora la cohesión.']
  ]],
  '¿G o J?': ['Aplica las normas de g y j.', [
    ['Ele_ir', 'Elige la letra.', 'g', ['j', 'gu'], 'Verbos en -gir con g.'],
    ['Gara_e', 'Elige la letra.', 'j', ['g', 'gu'], 'Palabras en -aje con j.'],
    ['Ori_en', 'Elige la letra.', 'g', ['j', 'gu'], 'Grupo -gen con g.'],
    ['Di_e (de decir)', 'Elige la letra.', 'j', ['g', 'gu'], 'Verbos sin g ni j en el infinitivo: j.'],
    ['Te_er', 'Elige la letra.', 'j', ['g', 'gu'], 'Excepción: tejer.'],
    ['Reloj_ería', 'Elige la palabra correcta.', 'Relojería', ['Relogería', 'Relojeria'], 'Terminación -jería y tilde en la í.']
  ]]
})
languageTopic(6, 9, 'Carcajada teatral', 'El teatro y la dramatización · Las acotaciones y los paréntesis · Frases hechas y refranes · El predicado verbal y sus complementos · Abreviaturas y siglas.', [
  ['Acotaciones', 'Indican movimientos, gestos, tono de voz, vestuario, decorado e iluminación. Van entre paréntesis y en cursiva.'],
  ['Refranes y frases hechas', 'El refrán es una frase popular que transmite una enseñanza («A quien madruga, Dios le ayuda»). La frase hecha tiene un sentido figurado («tomar el pelo»).'],
  ['Complementos del verbo', 'Complemento directo (¿qué?: compró entradas), indirecto (¿a quién?: a su hermana), circunstancial (cuándo, dónde, cómo: ayer, en el teatro, con ilusión).']
], {
  'Refranero': ['Refranes y frases hechas.', [
    ['«A quien madruga, Dios le ayuda.»', '¿Qué enseña?', 'El esfuerzo y la diligencia tienen premio', ['Hay que dormir mucho', 'No hay que trabajar'], 'Refrán.'],
    ['«Más vale prevenir que curar.»', '¿Qué enseña?', 'Es mejor anticiparse a los problemas', ['Hay que ir siempre al médico', 'Curar es fácil'], 'Prevención.'],
    ['«Tomar el pelo»', '¿Qué significa?', 'Burlarse de alguien', ['Peinar', 'Cortar el pelo'], 'Frase hecha.'],
    ['«No hay mal que por bien no venga.»', '¿Qué enseña?', 'De lo malo puede salir algo bueno', ['Todo es malo', 'El bien no existe'], 'Refrán optimista.'],
    ['¿En qué se diferencia el refrán de la frase hecha?', 'Elige la respuesta.', 'El refrán transmite una enseñanza', ['La frase hecha siempre rima', 'No hay diferencia'], 'El refrán es una sentencia.'],
    ['«Estar como pez en el agua»', '¿Qué significa?', 'Sentirse muy cómodo', ['Saber nadar', 'Tener frío'], 'Frase hecha.']
  ]],
  'Complementos del verbo': ['CD, CI y CC.', [
    ['«Compré entradas para el teatro.» ¿Qué es «entradas»?', 'Elige la respuesta.', 'Complemento directo', ['Complemento indirecto', 'Sujeto'], 'Responde a ¿qué?'],
    ['«Di las flores a la actriz.» ¿Qué es «a la actriz»?', 'Elige la respuesta.', 'Complemento indirecto', ['Complemento directo', 'Complemento circunstancial'], 'Responde a ¿a quién?'],
    ['«Ensayamos en el salón de actos.»', '¿Qué es «en el salón de actos»?', 'Complemento circunstancial de lugar', ['Complemento directo', 'Sujeto'], 'Responde a ¿dónde?'],
    ['«Actuó con mucha gracia.»', '¿Qué es «con mucha gracia»?', 'Complemento circunstancial de modo', ['Complemento indirecto', 'Atributo'], 'Responde a ¿cómo?'],
    ['«Mañana estrenamos la obra.»', '¿Qué es «mañana»?', 'Complemento circunstancial de tiempo', ['Sujeto', 'Complemento directo'], 'Responde a ¿cuándo?'],
    ['El predicado cuyo núcleo es un verbo distinto de ser, estar o parecer', '¿Cómo se llama?', 'Predicado verbal', ['Predicado nominal', 'Sujeto'], 'Con complementos del verbo.']
  ]],
  'Telón y acotaciones': ['Teatro, acotaciones, siglas y abreviaturas.', [
    ['(Con voz temblorosa, mirando al suelo.)', '¿Qué indica la acotación?', 'Cómo debe hablar y moverse el actor', ['El precio de la entrada', 'El título de la obra'], 'Indicaciones escénicas.'],
    ['Las acotaciones suelen escribirse…', 'Elige la respuesta.', 'Entre paréntesis y en cursiva', ['En mayúsculas y negrita', 'Entre comillas'], 'Para distinguirlas.'],
    ['Representación improvisada a partir de una situación', '¿Cómo se llama?', 'Improvisación', ['Lectura', 'Exposición'], 'Técnica dramática.'],
    ['«Escena 2.ª»', '¿Qué es «2.ª»?', 'Abreviatura de «segunda»', ['Una sigla', 'Un símbolo químico'], 'Ordinal abreviado.'],
    ['RAE', '¿Qué significa?', 'Real Academia Española', ['Red Autonómica de Escuelas', 'Revista de Arte Escénico'], 'Sigla.'],
    ['Género teatral que busca hacer reír', '¿Cuál es?', 'La comedia', ['La tragedia', 'El drama'], 'De ahí «carcajada».']
  ]]
})
