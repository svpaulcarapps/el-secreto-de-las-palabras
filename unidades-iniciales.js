const languagePractice = rows => rows.map(([prompt, answer, distractors, explanation]) =>
  [prompt, '', [answer, ...distractors], explanation])

const initialLanguageUnits = [
  {
    title: '1. Lenguas por el mundo',
    description: 'Practica cómo nos comunicamos y juega con palabras de significado parecido y contrario.',
    theory: [
      ['Sinónimos y antónimos', 'Los sinónimos tienen significados iguales o parecidos, como alegre y contento. Los antónimos tienen significados opuestos, como lleno y vacío.'],
      ['Elementos de la comunicación', 'El emisor envía un mensaje y el receptor lo recibe. El código es el sistema que usan para entenderse. El canal es el medio por el que viaja el mensaje y el contexto es la situación en que se comunican.'],
      ['Verbal y no verbal', 'La comunicación verbal utiliza una lengua oral, escrita o signada. Un dibujo, un gesto espontáneo o una señal luminosa pueden comunicar sin usar una lengua.'],
      ['Lenguas cooficiales', 'El castellano es oficial en todo el país. Entre las lenguas cooficiales están el gallego en Galicia, el euskera en el País Vasco, el catalán en Cataluña y el valenciano en la Comunitat Valenciana.']
    ],
    activities: {
      'Teoría': [],
      'Sinónimos y antónimos': languagePractice([
        ['Busca un sinónimo de alegre.', 'Contento', ['Triste','Vacío'], 'Alegre y contento expresan estados parecidos.'],
        ['Busca un antónimo de lleno.', 'Vacío', ['Repleto','Redondo'], 'Lleno y vacío expresan estados opuestos.'],
        ['«Nora subió las escaleras». ¿Qué verbo expresa lo contrario de subir?', 'Bajar', ['Ascender','Entrar'], 'Subir y bajar indican direcciones opuestas.'],
        ['«El ruido terminó». Cambia terminó por una palabra de significado parecido.', 'Acabó', ['Empezó','Aumentó'], 'Terminar y acabar pueden significar llegar al final.'],
        ['¿Qué pareja contiene dos sinónimos?', 'Valiente y atrevido', ['Frío y caliente','Abrir y cerrar'], 'Valiente y atrevido tienen sentidos cercanos en muchos contextos.'],
        ['¿Qué pareja contiene dos antónimos?', 'Cerca y lejos', ['Camino y sendero','Rápido y veloz'], 'Cerca y lejos indican distancias opuestas.'],
        ['«El pasillo estaba oscuro». ¿Qué adjetivo expresa lo contrario?', 'Iluminado', ['Sombrío','Largo'], 'Iluminado indica que hay luz.'],
        ['Cambia «sendero» por una palabra que conserve el sentido de la frase «Cruzaron el sendero del bosque».', 'Camino', ['Lago','Montaña'], 'Sendero es un tipo de camino.']
      ]),
      'Mensajes y señales': languagePractice([
        ['Irene escribe «Trae el cuaderno» a Luis. ¿Quién es el emisor?', 'Irene', ['Luis','El cuaderno'], 'El emisor envía el mensaje.'],
        ['Tomás lee una nota que le dejó Eva. ¿Quién es el receptor?', 'Tomás', ['Eva','La mesa'], 'El receptor recibe o interpreta el mensaje.'],
        ['El entrenador dice «Hoy jugamos a las cinco». ¿Cuál es el mensaje?', 'Hoy jugamos a las cinco', ['El entrenador','El castellano'], 'El mensaje es la información que se comunica.'],
        ['Dos amigas se envían una carta en castellano. ¿Cuál es el código?', 'El castellano', ['El papel','El buzón'], 'El código es el sistema de signos que comparten.'],
        ['Una niña deja una nota en papel. ¿Qué medio lleva el mensaje?', 'La nota en papel', ['La niña','El idioma'], 'El canal es el medio por el que se transmite la información.'],
        ['Un árbitro levanta una tarjeta amarilla. ¿Qué tipo de comunicación usa en ese gesto?', 'No verbal', ['Verbal escrita','Verbal oral'], 'Usa una señal visual en lugar de palabras.'],
        ['Un compañero escribe «gracias» en una nota. ¿Qué tipo de comunicación usa?', 'Verbal escrita', ['Verbal oral','No verbal'], 'La nota contiene palabras de una lengua.'],
        ['Hablas con alguien por teléfono y no oyes bien. ¿Qué ayuda a entender el mensaje?', 'Pedir que lo repita con calma', ['Hablar los dos a la vez','Aumentar el ruido de fondo'], 'Escuchar por turnos y aclarar dudas ayuda a entendernos.']
      ]),
      'Lenguas y lugares': languagePractice([
        ['¿Qué lengua es oficial en toda España?', 'Castellano', ['Gallego','Euskera'], 'El castellano es oficial en todo el país.'],
        ['¿Qué lengua es cooficial con el castellano en Galicia?', 'Gallego', ['Valenciano','Euskera'], 'El gallego es lengua cooficial en Galicia.'],
        ['¿Qué lengua es cooficial con el castellano en el País Vasco?', 'Euskera', ['Gallego','Catalán'], 'El euskera es lengua cooficial en el País Vasco.'],
        ['¿Qué lengua es cooficial con el castellano en la Comunitat Valenciana?', 'Valenciano', ['Gallego','Euskera'], 'El valenciano es lengua cooficial en la Comunitat Valenciana.'],
        ['¿Qué lengua se habla en Cataluña y es cooficial allí?', 'Catalán', ['Gallego','Euskera'], 'El catalán es una de las lenguas oficiales de Cataluña.'],
        ['Una palabra suena distinta en dos lenguas. ¿Pueden expresar la misma idea?', 'Sí, distintas lenguas pueden expresar la misma idea', ['Solo si suenan igual','Solo si se escriben con las mismas letras'], 'Las lenguas pueden usar palabras distintas para comunicar una misma idea.']
      ])
    }
  },
  {
    title: '2. Universo avatar',
    description: 'Construye descripciones, elige adjetivos y practica el punto, los diminutivos y los aumentativos.',
    theory: [
      ['Adjetivos', 'Un adjetivo puede decir cómo es alguien o algo. Normalmente concuerda con el sustantivo en género y número, como mochila ligera y mochilas ligeras.'],
      ['El punto', 'El punto y seguido separa oraciones de un párrafo. El punto y aparte cierra un párrafo. El punto final cierra el texto. Después de un punto empieza una mayúscula.'],
      ['Diminutivos y aumentativos', 'Un diminutivo puede indicar pequeño tamaño o cariño, como gatito. Un aumentativo puede indicar un tamaño grande o intensidad, como golazo.'],
      ['Describir a una persona', 'Primero preséntala. Después explica su aspecto, cómo va vestida y cómo es su carácter. Algún detalle de sus aficiones ayuda a imaginarla.']
    ],
    activities: {
      'Teoría': [],
      'Adjetivos en acción': languagePractice([
        ['Elige el adjetivo de «La cometa roja voló muy alto».', 'Roja', ['Cometa','Voló'], 'Roja indica cómo es la cometa.'],
        ['Completa «las mochilas ___».', 'Ligeras', ['Ligero','Ligera'], 'Mochilas es femenino plural, como ligeras.'],
        ['Elige la pareja en la que el adjetivo concuerda con el sustantivo.', 'Calcetines limpios', ['Calcetines limpia','Calcetín limpias'], 'Calcetines y limpios son masculinos plurales.'],
        ['¿Qué adjetivo describe a la perrita en «Una perrita curiosa miraba el jardín»?', 'Curiosa', ['Miraba','Jardín'], 'Curiosa describe a la perrita.'],
        ['Completa «El sendero ___ cruza el prado».', 'Estrecho', ['Estrechas','Estrecha'], 'Sendero es masculino singular.'],
        ['¿En qué frase hay un adjetivo que indica el tamaño?', 'El paraguas pequeño cabe en la mochila', ['El paraguas se abrió','El paraguas está aquí'], 'Pequeño indica el tamaño del paraguas.'],
        ['Cambia «el dibujo gracioso» al plural.', 'Los dibujos graciosos', ['Los dibujos gracioso','Las dibujos graciosas'], 'Dibujos y graciosos deben concordar.'],
        ['«La tortuga tranquila descansó». ¿Qué añade tranquila?', 'Cómo estaba la tortuga', ['Quién descansó','El lugar donde descansó'], 'Tranquila aporta una característica.']
      ]),
      'Pon el punto': languagePractice([
        ['Elige la forma correcta de separar estas dos ideas.', 'La cuerda se soltó. Volvimos a atarla.', ['La cuerda se soltó volvimos a atarla.','La cuerda se soltó. volvimos a atarla.'], 'El punto separa las oraciones. La segunda empieza con mayúscula.'],
        ['«La liebre saltó. Después se escondió». Las dos oraciones forman un párrafo. ¿Qué punto hay tras saltó?', 'Punto y seguido', ['Punto y aparte','Punto final'], 'El punto y seguido separa dos oraciones del mismo párrafo.'],
        ['Terminas un párrafo para empezar otro sobre una idea distinta. ¿Qué punto necesitas?', 'Punto y aparte', ['Punto y seguido','Punto final'], 'El punto y aparte separa párrafos.'],
        ['¿Cómo se llama el punto que cierra un texto?', 'Punto final', ['Punto y seguido','Punto y aparte'], 'El punto final indica que el texto se ha acabado.'],
        ['Elige la versión bien escrita.', 'El gato bebió agua. Luego se durmió.', ['El gato bebió. Agua luego se durmió.','El gato bebió agua luego. Se durmió.'], 'Cada oración expresa una idea completa.'],
        ['Tras el punto en «Leo colocó el papel. ___ pintó una estrella», ¿qué forma encaja?', 'Después', ['después','DESpués'], 'Después de un punto se escribe mayúscula inicial.'],
        ['¿Dónde debe ir el punto en «Salió el sol abrimos la ventana»?', 'Después de sol', ['Después de el','Después de abrimos'], 'Salió el sol es la primera oración.'],
        ['¿Qué versión tiene las dos oraciones completas y bien separadas?', 'Perdí el mapa. Pregunté cómo llegar.', ['Perdí el mapa pregunté cómo llegar.','Perdí el mapa. pregunté cómo llegar.'], 'Tras la primera idea se pone un punto y se empieza con mayúscula.']
      ]),
      'Palabras grandes y pequeñas': languagePractice([
        ['¿Cuál es el diminutivo de gato?', 'Gatito', ['Gatazo','Gato'], 'Gatito puede indicar tamaño pequeño o cariño.'],
        ['¿Cuál es el aumentativo de gol?', 'Golazo', ['Golecito','Gol'], 'Golazo puede expresar que el gol fue espectacular.'],
        ['«La hormiga vive en una casita». ¿Qué palabra contiene un diminutivo?', 'Casita', ['Hormiga','Vive'], 'Casita se forma a partir de casa.'],
        ['¿De qué palabra procede perrito?', 'Perro', ['Pera','Pelo'], 'Perrito es un diminutivo de perro.'],
        ['¿Qué palabra puede sugerir que una casa es muy grande?', 'Caserón', ['Casita','Casa'], 'Caserón es un aumentativo de casa.'],
        ['¿Qué pareja contiene un diminutivo y su palabra de origen?', 'Pajarito y pájaro', ['Pajarito y jaula','Pajarito y ala'], 'Pajarito se forma a partir de pájaro.'],
        ['Elige la palabra que sugiere un zapato muy pequeño.', 'Zapatito', ['Zapatazo','Zapatero'], 'Zapatito es un diminutivo de zapato.'],
        ['«¡Vaya perrazo!». ¿Qué forma aparece en la oración?', 'Un aumentativo de perro', ['Un diminutivo de perro','Un plural de perro'], 'Perrazo puede expresar tamaño grande o intensidad.']
      ]),
      'Describe tu avatar': []
    }
  }
]
