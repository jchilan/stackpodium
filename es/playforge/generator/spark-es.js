/* Spanish (Spain) copy and keywords for Game Idea Spark.
   Loaded after /playforge/generator/spark.js. Registers locale "es".
   On-screen loop, scope, stack, and Plan Pack outline are Spanish.
   The Cursor prompt stays on the English template in spark.js. */
(function (root) {
  var es = {
    errors: {
      empty: "Describe el juego. Con una línea basta.",
      short: "Añade un poco más. Con una frase basta.",
      level: "Elige Principiante o Vibe coder."
    },
    levelLabel: {
      beginner: "Principiante",
      vibe: "Vibe coder"
    },
    extraToneWords: {
      cozy: ["acogedor", "acogedora", "acogedores", "acogedoras", "reconfortante", "reconfortantes", "relajante", "relajantes"],
      horror: ["aterrador", "aterradora", "aterradores", "espeluznante", "espeluznantes", "siniestro", "siniestra", "terrorifico", "terrorífico", "de miedo"],
      funny: ["gracioso", "graciosa", "graciosos", "comico", "cómico", "comica", "cómica", "chistoso", "chistosa", "chiste", "chistes", "broma", "bromas"]
    },
    extraWords: {
      farm: ["granja", "granjas", "cultivo", "cultivos", "cosecha", "cosechas", "cosechar", "huerto", "huertos", "jardin", "jardín", "jardines", "granero", "graneros", "granjero", "granjera", "granjeros", "agricultor", "agricultora", "agricultura"],
      space: ["espacio", "espacial", "asteroide", "asteroides", "galaxia", "galaxias", "nave espacial", "naves espaciales", "cohete", "cohetes", "orbita", "órbita", "orbitas", "órbitas", "alienigena", "alienígena", "alienigenas", "alienígenas", "planeta", "planetas", "luna"],
      puzzle: ["puzle", "puzles", "rompecabezas"],
      roguelike: ["permamuerte"],
      platformer: ["plataformas", "plataformero", "plataformeros", "plataformera", "desplazamiento lateral", "scroll lateral"],
      horror: ["terror", "supervivencia de terror", "fantasma", "fantasmas", "embrujado", "embrujada", "embrujados", "zombi", "zombis"],
      card: ["cartas", "carta", "juego de cartas", "baraja", "solitario", "póker"],
      racing: ["carreras", "carrera", "coche de carreras", "coches de carreras", "gran premio", "formula 1", "fórmula 1"],
      shooter: ["matamarcianos", "disparos", "juego de disparos"],
      rpg: ["rol", "juego de rol", "mazmorra", "mazmorras", "mision", "misión", "misiones"],
      tower: ["defensa de torres", "torres de defensa"],
      rhythm: ["ritmo", "juego de ritmo"],
      stealth: ["sigilo", "sigiloso", "sigilosa", "infiltracion", "infiltración", "infiltrarse"],
      survival: ["supervivencia", "hambre", "morir de hambre"],
      tycoon: ["magnate", "restaurante", "cafeteria", "cafetería"],
      mystery: ["misterio", "misterios", "crimen", "asesinato"],
      fighter: ["lucha", "pelea", "peleas", "peleador", "juego de lucha"],
      sports: ["deporte", "deportes", "futbol", "fútbol", "baloncesto", "beisbol", "béisbol", "tenis"],
      idle: ["juego idle"]
    },
    tones: {
      cozy: { note: "Mantén un tono cálido y de poco riesgo. Fallar un objetivo debería sentirse como un vaso derramado, no como un reproche." },
      horror: { note: "Mantén un tono inquietante: un espacio pequeño, poca visibilidad y ningún sistema de gore en el prototipo." },
      funny: { note: "Mantén un tono cómico. Escribe la frase de victoria y la de derrota como chistes que se leen de un tirón." }
    },
    stack: {
      vibe: {
        name: "Phaser 3 + Vite + TypeScript",
        details: function (fit) {
          return [
            "Phaser 3 dibuja el juego. Vite arranca el servidor local. TypeScript tipa el poco estado que hay.",
            fit,
            "Ya arrancas proyectos y lees un diff, así que este boceto no enseña el editor.",
            "Sigue sin haber backend, cuentas ni un segundo framework de interfaz."
          ];
        }
      },
      html: {
        name: "Un solo archivo HTML con HTML y CSS (p5.js solo si quieres un lienzo)",
        details: function (fit) {
          return [
            "Un archivo HTML que abres en el navegador. Sin npm, sin Vite y sin TypeScript.",
            "Coloca las cartas con HTML y CSS.",
            fit,
            "Añade p5.js con una sola etiqueta script solo si quieres un lienzo. Kaboom.js es la otra opción de un solo archivo si prefieres mover sprites. Sin servidor."
          ];
        }
      },
      p5: {
        name: "Un solo archivo HTML con p5.js",
        details: function (fit) {
          return [
            "Un archivo HTML que abres en el navegador. Sin npm, sin Vite y sin TypeScript.",
            "Carga p5.js con una sola etiqueta script. Esa etiqueta es una línea del archivo. No se instala.",
            fit,
            "Kaboom.js es la alternativa si quieres sprites y colisiones más que un bucle de dibujo. Sin servidor."
          ];
        }
      },
      kaboom: {
        name: "Un solo archivo HTML con Kaboom.js",
        details: function (fit) {
          return [
            "Un archivo HTML que abres en el navegador. Sin npm, sin Vite y sin TypeScript.",
            "Carga Kaboom.js con una sola etiqueta script. Esa etiqueta es una línea del archivo. No se instala.",
            fit,
            "p5.js es la alternativa si prefieres dibujar cada fotograma en lugar de usar objetos de juego. Sin servidor."
          ];
        }
      }
    },
    packCopy: {
      sketch: "Boceto del bucle, el alcance del fin de semana, el stack y el primer prompt",
      openBeginner: "Abre Cursor, crea un archivo HTML vacío y aprende las palabras que usa el primer prompt",
      openVibe: "Crea el proyecto con Phaser 3, Vite y TypeScript y arranca una escena",
      closeBeginner: "Usa la comprobación final: puedes abrir el archivo, jugar esa parte y explicar qué hace cada pieza",
      closeVibe: "Ejecuta el proyecto, juega esa parte y confirma que no hay errores de tipos",
      gdd: ["Título", "El jugador", "La acción principal", "Cómo empieza y acaba una partida", "Qué deja fuera el prototipo"],
      voiceBeginner: "Voz de Principiante: cada paso dice dónde hay que pulsar, qué significan las palabras y cómo saber que ha funcionado.",
      voiceVibe: "Voz de Vibe coder: un plan más corto. Primero las decisiones y el alcance, luego los prompts, sin recorrido por el editor."
    },
    genres: {
      farm: {
        label: "Granja",
        gesture: "una parcela que el jugador puede cuidar",
        fit: "Una cuadrícula pequeña en la que se hace clic es todo el juego, así que basta una herramienta 2D ligera.",
        loop: [
          { label: "Mañana", text: "Gasta un pequeño depósito de energía para plantar, regar o cosechar en una parcela de 4 por 4." },
          { label: "Anochecer", text: "Cada cultivo muestra un humor. Da una sola orden a todo el campo." },
          { label: "Noche", text: "Los cultivos de buen humor ayudan. Un cultivo descuidado provoca un único problema que se ve." },
          { label: "Amanecer", text: "Ganas tras 3 noches con el campo intacto, o pierdes cuando 2 parcelas están invadidas." }
        ],
        weekend: [
          "Una pantalla, una cuadrícula de 4 por 4 y tres tipos de cultivo.",
          "Un recurso, la energía, y un suceso nocturno.",
          "Una victoria y una derrota a las que se llega en unos minutos."
        ],
        cut: [
          "Estaciones, clima y una campaña con historia.",
          "PNJ, una tienda y un árbol de fabricación.",
          "Cuentas, guardados en la nube y multijugador."
        ]
      },
      space: {
        label: "Espacio",
        gesture: "una nave que se pilota entre un solo peligro",
        fit: "Una nave y un peligro necesitan un sprite y un bucle, no un framework de campaña.",
        loop: [
          { label: "Despegue", text: "Pon una nave en pantalla con un número de casco que el jugador pueda leer." },
          { label: "Deriva", text: "Se pilota, y se esquiva o se dispara. Un solo peligro, con el nombre de la idea si lo trae." },
          { label: "Presión", text: "El campo se llena un poco más cada pocos segundos. Sin segunda arma." },
          { label: "Atraque", text: "La partida acaba cuando el casco llega a cero o cuando se agota un temporizador corto. Ofrece una mejora y luego reinicia." }
        ],
        weekend: [
          "Una nave, un peligro y controles de teclado o de puntero.",
          "Un número de casco, una puntuación y un fin de partida en la misma pantalla.",
          "Una elección de mejora entre partidas, escrita en el código."
        ],
        cut: [
          "Un mapa de la galaxia, comercio y gestión de la tripulación.",
          "Árboles de armas, fabricación y una historia.",
          "Clasificaciones en línea, cuentas y multijugador."
        ]
      },
      puzzle: {
        label: "Puzle",
        gesture: "un tablero y un solo tipo de movimiento",
        fit: "Un tablero y un solo tipo de movimiento son un bucle de dibujo más una comprobación, no un generador de niveles.",
        loop: [
          { label: "Leer", text: "Muestra el objetivo en una frase y un tablero pequeño." },
          { label: "Mover", text: "El jugador hace un solo tipo de movimiento: deslizar, girar o intercambiar." },
          { label: "Comprobar", text: "El tablero muestra al momento si ese movimiento ha servido." },
          { label: "Resolver", text: "Se gana al llegar al objetivo dentro de un límite de movimientos. Reiniciar devuelve el mismo tablero." }
        ],
        weekend: [
          "Un puzle, no un editor de niveles ni un paquete de niveles.",
          "Con deshacer basta. Sin tienda de pistas.",
          "Una victoria clara y un reinicio del mismo tablero."
        ],
        cut: [
          "Cien niveles, un mapa del mundo y un editor de niveles.",
          "Temporizadores que castigan pensar, y una economía de pistas.",
          "Cuentas, puzles diarios desde un servidor y clasificaciones."
        ]
      },
      roguelike: {
        label: "Roguelike",
        gesture: "una partida que se acaba, más una mejora entre intentos",
        fit: "Tres salas y una mejora deberían quedarse en una lista corta de reglas, no en una base de datos de objetos.",
        loop: [
          { label: "Entrar", text: "Una sala, el jugador y un solo tipo de enemigo." },
          { label: "Actuar", text: "Una acción: moverse, golpear o usar el único objeto." },
          { label: "Botín", text: "Limpiar la sala ofrece una mejora. Esa elección es el único progreso entre partidas." },
          { label: "Fin", text: "Perder acaba la partida. La siguiente empieza de cero, con la misma regla de una sola mejora." }
        ],
        weekend: [
          "Tres salas en fila y luego una derrota que acaba la partida.",
          "Un tipo de enemigo y una elección de mejora.",
          "La partida se pierde del todo. Sin pueblo y sin pantalla de alijo."
        ],
        cut: [
          "Árboles de habilidades, clases y decenas de objetos.",
          "Un pueblo base, tiendas y trasfondo.",
          "Multijugador, temporadas y guardados en la nube."
        ]
      },
      platformer: {
        label: "Plataformas",
        gesture: "un salto sobre un hueco",
        fit: "Correr, saltar y una meta caben en una fase corta.",
        loop: [
          { label: "Aparecer", text: "Un tramo corto de suelo, un hueco y el jugador." },
          { label: "Saltar", text: "Izquierda, derecha y salto. Ese es todo el movimiento." },
          { label: "Peligro", text: "Un obstáculo cuesta una vida: un pozo o una patrulla." },
          { label: "Meta", text: "Tocar la bandera para ganar. Tres vidas y el mismo tramo se reinicia." }
        ],
        weekend: [
          "Una pantalla, o una fase horizontal muy corta.",
          "Correr, saltar, un peligro y una meta.",
          "Tres vidas y un reinicio. Sin desbloquear habilidades."
        ],
        cut: [
          "Un mapa del mundo, cinemáticas y fases de jefe.",
          "Árboles de doble salto, contadores de coleccionables y secretos.",
          "Fantasmas en línea, compartir niveles y cuentas."
        ]
      },
      horror: {
        label: "Terror",
        gesture: "una búsqueda lenta con algo que evitar",
        fit: "Una habitación, unos pocos puntos y una amenaza que se acerca no necesitan un sistema de combate.",
        loop: [
          { label: "Llegar", text: "Una habitación en penumbra. El objetivo cabe en una frase, por ejemplo encontrar la llave." },
          { label: "Buscar", text: "Caminar e interactuar con dos o tres puntos." },
          { label: "Amenaza", text: "Algo se acerca si te entretienes o haces ruido. El prototipo no tiene combate." },
          { label: "Salir", text: "Ganas al llegar a la salida. Pierdes si la amenaza alcanza al jugador." }
        ],
        weekend: [
          "Una habitación, dos o tres cosas que inspeccionar y una salida.",
          "Un límite de visión o una luz sencilla, y una amenaza.",
          "Sin combate, sin cuadrícula de inventario y sin sistema de gore."
        ],
        cut: [
          "Un pueblo abierto, fabricación de armas y un juego de cordura.",
          "Un editor de sustos, cinemáticas y una lista de monstruos.",
          "Multijugador, chat de voz y cuentas."
        ]
      },
      cozy: {
        label: "Acogedor",
        gesture: "una acción reconfortante que se repite",
        fit: "Una acción reconfortante en una habitación es un boceto, no un simulador de vida.",
        loop: [
          { label: "Instalarse", text: "Una habitación y un verbo reconfortante, como remover, regar, colocar o servir." },
          { label: "Cuidar", text: "Repite ese verbo unas pocas veces. Un medidor se llena." },
          { label: "Visita", text: "Una interrupción pequeña con un sí o un no." },
          { label: "Cerrar", text: "La sesión acaba al anochecer. Tres sesiones son todo el prototipo." }
        ],
        weekend: [
          "Una habitación y una acción repetida.",
          "Un medidor, una interrupción y una frase de fin del día.",
          "Un fallo no más duro que un vaso derramado o un volver a empezar."
        ],
        cut: [
          "Árboles de habilidades, combate y una ciudad.",
          "Decenas de recetas, visitas y decoraciones.",
          "Visitas en línea, cuentas y una hoja de cálculo de fabricación."
        ]
      },
      card: {
        label: "Cartas",
        gesture: "robar una carta, jugarla y resolverla",
        fit: "Diez cartas y una mano son primero un problema de maquetación. Sáltate un framework de construcción de mazos.",
        loop: [
          { label: "Robar", text: "Una mano de tres cartas de una baraja de diez." },
          { label: "Jugar", text: "Juega una carta. Hace lo único que lleva escrito." },
          { label: "Resolver", text: "Reacciona un número contrario: una carta rival o una barra de amenaza." },
          { label: "Fin", text: "La ronda acaba cuando la baraja se vacía o la puntuación llega a un objetivo." }
        ],
        weekend: [
          "Diez cartas escritas en el código. Cada carta es un nombre más un efecto.",
          "Una mano, una jugada y un número contrario.",
          "Sin abrir sobres, sin pantalla de colección y sin rangos."
        ],
        cut: [
          "Cientos de cartas, rarezas y un editor de mazos.",
          "Una economía, una tienda y la animación de abrir sobres.",
          "Juego en línea, cuentas y clasificaciones."
        ]
      },
      racing: {
        label: "Carreras",
        gesture: "una vuelta y una meta",
        fit: "Un circuito, un coche y un contador de vueltas bastan para sentir la carrera.",
        loop: [
          { label: "Parrilla", text: "Un coche y un circuito corto que se ve entero de una vez." },
          { label: "Conducir", text: "Se gira y se acelera. No hay pantalla de ajustes." },
          { label: "Rival", text: "Un rival, o una línea fantasma, comparte el mismo circuito." },
          { label: "Meta", text: "Tres vueltas, o un reloj. Luego el mismo circuito se reinicia." }
        ],
        weekend: [
          "Un circuito dibujado con formas simples y un coche.",
          "Girar, acelerar, un contador de vueltas y un choque que solo te frena.",
          "Un rival o una línea fantasma. Sin garaje."
        ],
        cut: [
          "Una temporada, patrocinadores y circuitos con licencia.",
          "Personalizar el coche, modelos de daño y ajustes finos.",
          "Multijugador, cuentas y repeticiones."
        ]
      },
      shooter: {
        label: "Disparos",
        gesture: "moverse y disparar a un solo tipo de enemigo",
        fit: "Una arena y un tipo de enemigo bastan para probar la puntería.",
        loop: [
          { label: "Entrar", text: "El jugador está en una arena." },
          { label: "Disparar", text: "Moverse y disparar. Un arma, sin pantalla de recogidas." },
          { label: "Oleada", text: "Un puñado de enemigos que se mueven con un patrón simple." },
          { label: "Limpiar", text: "Sobrevive a la oleada, o pierde tras tres impactos." }
        ],
        weekend: [
          "Una arena, un arma y un tipo de enemigo.",
          "Moverse, apuntar y una derrota a los tres impactos.",
          "Sin botín, sin clases y sin segunda arma."
        ],
        cut: [
          "Una campaña, cinemáticas y secuencias guionizadas.",
          "Rareza del botín, clases y vehículos.",
          "Emparejamiento, cuentas y clasificaciones."
        ]
      },
      rpg: {
        label: "Rol",
        gesture: "un recado y un número que cambia",
        fit: "Un recado y un número que cambia son el prototipo, no un mundo abierto.",
        loop: [
          { label: "Entrar", text: "Una habitación, el jugador y una persona con quien hablar o una puerta." },
          { label: "Elegir", text: "Dos opciones y una consecuencia que el jugador ve." },
          { label: "Número", text: "Cambia una estadística: salud, oro o confianza." },
          { label: "Resolver", text: "Ganas al terminar el recado. Pierdes si ese número llega a cero." }
        ],
        weekend: [
          "Una habitación y un recado.",
          "Dos opciones y un número en pantalla.",
          "Sin cuadrícula de inventario y sin grupo."
        ],
        cut: [
          "Un mundo abierto, un árbol de habilidades y la gestión del grupo.",
          "Mazmorras procedurales, tablas de botín y árboles de diálogo.",
          "Cuentas, guardados en la nube y multijugador."
        ]
      },
      tower: {
        label: "Defensa de torres",
        gesture: "colocar una torre en un camino",
        fit: "Un camino, una torre y tres oleadas demuestran el bucle.",
        loop: [
          { label: "Colocar", text: "Un camino y tres sitios donde puede ir una torre." },
          { label: "Oleada", text: "Una fila de enemigos recorre el camino." },
          { label: "Gastar", text: "Las torres cuestan la única moneda. Parar a los enemigos la devuelve." },
          { label: "Aguantar", text: "Sobrevive a 3 oleadas, o pierde cuando se cuelan demasiados." }
        ],
        weekend: [
          "Un camino, un tipo de torre y tres oleadas.",
          "Un contador de monedas y un contador de fugas.",
          "Sin unidad héroe y sin árbol de mejoras."
        ],
        cut: [
          "Diez tipos de torre y un árbol de habilidades.",
          "Un mapa de campaña, habilidades y un héroe.",
          "Multijugador, cuentas y clasificaciones."
        ]
      },
      rhythm: {
        label: "Ritmo",
        gesture: "pulsar a tiempo",
        fit: "Un carril y una fila corta de pulsos demuestran el ritmo.",
        loop: [
          { label: "Escuchar", text: "Un ritmo corto, mostrado como marcas en un carril." },
          { label: "Acertar", text: "Pulsa una tecla, o toca la pantalla, cuando una marca llega." },
          { label: "Puntuación", text: "Los aciertos y los fallos cambian una puntuación que se lee." },
          { label: "Fin", text: "El bucle dura unos 20 segundos y luego muestra un resultado." }
        ],
        weekend: [
          "Un carril y una fila de marcas escrita en el código.",
          "Una entrada, una puntuación y un final a los 20 segundos.",
          "Sin importador de canciones y sin editor de partituras."
        ],
        cut: [
          "Una biblioteca musical, un editor de partituras y varios instrumentos.",
          "Rango en línea, repeticiones y un laboratorio de calibración.",
          "Cuentas, un modo historia y pistas con licencia."
        ]
      },
      stealth: {
        label: "Sigilo",
        gesture: "esperar y cruzar un hueco vigilado",
        fit: "Un guardia y un hueco que cruzar demuestran el sigilo.",
        loop: [
          { label: "Observar", text: "Un guardia con un cono de visión visible, en una habitación." },
          { label: "Acechar", text: "Muévete cuando el cono mira a otro lado. Un botón esconde al jugador." },
          { label: "Coger", text: "Llega a un objeto o a una puerta sin que te vean." },
          { label: "Visto", text: "Si te ven, el intento falla. El reinicio es inmediato." }
        ],
        weekend: [
          "Una habitación, un guardia y un cono de visión que el jugador ve.",
          "Un objeto o una puerta como meta, y un reinicio inmediato.",
          "Sin combate y sin rueda de artilugios."
        ],
        cut: [
          "Un árbol de artilugios, disfraces y cascadas de alarmas.",
          "Una ciudad, varios guardias con horarios y un minimapa.",
          "Multijugador, cuentas y una campaña con historia."
        ]
      },
      survival: {
        label: "Supervivencia",
        gesture: "reunir un recurso antes de que un medidor se vacíe",
        fit: "Un recurso y un medidor que baja demuestran la presión.",
        loop: [
          { label: "Reunir", text: "Un nodo de recurso y un inventario de tres huecos." },
          { label: "Gastar", text: "Convierte ese recurso en lo único que necesitas, como un fuego o una comida." },
          { label: "Medidor", text: "El hambre o el frío bajan con el tiempo, en pantalla." },
          { label: "Noche", text: "Cumple el objetivo antes de que el medidor se vacíe." }
        ],
        weekend: [
          "Una pantalla, un recurso y un medidor que baja.",
          "Tres huecos de inventario y un resultado fabricado.",
          "Victoria si el medidor aguanta, derrota si se vacía."
        ],
        cut: [
          "Un árbol tecnológico, biomas y una cuadrícula para construir una base.",
          "Combate, asaltos y una campaña con historia.",
          "Cooperativo, cuentas y guardados en la nube."
        ]
      },
      tycoon: {
        label: "Tycoon",
        gesture: "atender a un cliente y quedarse la moneda",
        fit: "Un mostrador, un cliente y un total de monedas demuestran la tienda.",
        loop: [
          { label: "Abrir", text: "Un mostrador y un solo tipo de cliente." },
          { label: "Servir", text: "Una acción completa un pedido y paga monedas." },
          { label: "Comprar", text: "Las monedas compran la única mejora." },
          { label: "Cerrar", text: "El día acaba con un temporizador. Tres días son el prototipo." }
        ],
        weekend: [
          "Un producto, un tipo de cliente y un contador de monedas.",
          "Una mejora que cambia un número que se ve.",
          "Tres días cortos y luego un total."
        ],
        cut: [
          "IA de empleados, la bolsa y varias tiendas.",
          "Modo decoración, cadenas de suministro y préstamos.",
          "Visitantes en línea, cuentas y anuncios."
        ]
      },
      mystery: {
        label: "Misterio",
        gesture: "leer una pista y hacer una acusación",
        fit: "Tres pistas y una acusación demuestran el caso.",
        loop: [
          { label: "Escena", text: "Una habitación y tres pistas en las que se puede hacer clic." },
          { label: "Nota", text: "El juego escribe cada pista en una lista corta." },
          { label: "Preguntar", text: "Una pregunta con dos respuestas." },
          { label: "Acusar", text: "Elige una solución entre dos opciones. El juego dice si es la correcta." }
        ],
        weekend: [
          "Un caso escrito en el código, tres pistas y una lista a modo de cuaderno.",
          "Una pregunta y una acusación de dos opciones.",
          "Sin analizador de texto y sin segundo caso."
        ],
        cut: [
          "Una ciudad de casos, voces y una herramienta de tablero de pruebas.",
          "Crímenes procedurales, interrogatorios y un simulador de relaciones.",
          "Multijugador, cuentas y guardados en la nube."
        ]
      },
      fighter: {
        label: "Lucha",
        gesture: "un ataque y una barra de salud",
        fit: "Un ataque, un bloqueo y una barra de salud demuestran el combate.",
        loop: [
          { label: "Enfrentarse", text: "Dos figuras en un escenario plano. El jugador controla una." },
          { label: "Golpear", text: "Un botón de ataque y un bloqueo. Sin lista de combos." },
          { label: "Asalto", text: "Una barra de salud. El asalto acaba cuando una barra se vacía." },
          { label: "Revancha", text: "Al mejor de tres en el mismo escenario." }
        ],
        weekend: [
          "Un escenario y un rival con un patrón simple.",
          "Ataque, bloqueo y una barra de salud.",
          "Al mejor de tres y luego un reinicio. Sin pantalla de lista de movimientos."
        ],
        cut: [
          "Un plantel, supers y herramientas de frames.",
          "Modo historia, cinemáticas y desbloqueos.",
          "Juego en línea con rango y cuentas."
        ]
      },
      idle: {
        label: "Idle",
        gesture: "un número que sube",
        fit: "Un número que sube, y una mejora, demuestran el clic.",
        loop: [
          { label: "Pulsar", text: "Un botón produce el único recurso." },
          { label: "Comprar", text: "Ese recurso contrata al único ayudante, que lo produce despacio." },
          { label: "Mirar", text: "El número sube solo. No hay segunda pantalla." },
          { label: "Meta", text: "Llega a un número objetivo para ganar. Un reinicio empieza de cero." }
        ],
        weekend: [
          "Una moneda, un botón y una mejora.",
          "Números que suben mientras la página está abierta.",
          "Un objetivo y un reinicio. Sin capa de prestigio."
        ],
        cut: [
          "Capas de prestigio, una red de habilidades y varias monedas.",
          "Anuncios, muros de ofertas y una tienda de impulsos.",
          "Cuentas, guardados en la nube y una historia."
        ]
      },
      sports: {
        label: "Deportes",
        gesture: "un tanto en un campo simple",
        fit: "Un campo y una forma de marcar demuestran el deporte.",
        loop: [
          { label: "Empezar", text: "Dos bandos en un campo simple. El jugador controla una figura." },
          { label: "Jugar", text: "Un verbo, como chutar, lanzar o golpear, apuntando con las teclas o el puntero." },
          { label: "Marcar", text: "El intento entra o falla. El primero que llega a 3 gana." },
          { label: "Otra vez", text: "El mismo campo se reinicia. No hay temporada." }
        ],
        weekend: [
          "Un campo, una figura del jugador y una forma de marcar.",
          "Un rival que se mueve de forma simple.",
          "El primero a 3 y luego un reinicio. Sin temporada."
        ],
        cut: [
          "Ligas, gestión del equipo y fichajes.",
          "Equipos con licencia, equipaciones y comentaristas.",
          "Juego en línea, cuentas y un modo carrera."
        ]
      },
      generic: {
        label: "Una pantalla",
        gesture: "una acción repetida y un final claro",
        fit: "Una acción repetida, más una victoria y una derrota claras, muestra si la idea es divertida.",
        loop: [
          { label: "Meta", text: "Pon la frase del jugador en pantalla como condición de victoria." },
          { label: "Actuar", text: "El jugador repite una acción: moverse, elegir o acertar un pulso." },
          { label: "Presión", text: "Un temporizador o un contador de fallos hace que esa acción importe." },
          { label: "Fin", text: "Una victoria y una derrota viven en la misma pantalla, y luego un reinicio." }
        ],
        weekend: [
          "Una pantalla y una acción repetida.",
          "Una victoria, una derrota y un reinicio. Sin menús más allá de empezar.",
          "Formas de color o texto. Sin producción de arte."
        ],
        cut: [
          "Un segundo modo, un editor de niveles y una historia.",
          "Cuentas, un servidor y multijugador.",
          "Una cadena de recursos, cinemáticas y un laberinto de ajustes."
        ]
      }
    },
    packs: {
      farm: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Dibuja la parcela de 4 por 4",
          "Añade tres tipos de cultivo",
          "Gasta energía para plantar, regar o cosechar",
          "Muestra un humor en cada cultivo",
          "Añade una orden al anochecer para el campo",
          "Añade un problema nocturno que se vea",
          "Victoria, derrota y reinicio"
        ],
        beats: [
          "Dibuja la parcela de 4 por 4 en una pantalla",
          "Añade tres tipos de cultivo como formas o texto",
          "Gasta energía para plantar, regar o cosechar",
          "Muestra un humor en cada cultivo",
          "Añade una orden al anochecer para todo el campo",
          "Añade un problema nocturno que el jugador vea",
          "Gana tras 3 noches, o pierde cuando 2 parcelas están invadidas",
          "Juega un bucle completo y anota lo único que todavía no encaja",
          "Deja fuera las estaciones, los PNJ y la tienda"
        ]
      },
      space: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Pon una nave en pantalla con un número de casco",
          "Pilota, y esquiva o dispara a un peligro",
          "Haz que el campo se llene un poco con el tiempo",
          "Acaba la partida a casco cero o con un temporizador corto",
          "Ofrece una mejora y luego reinicia",
          "Lleva la puntuación en la misma pantalla",
          "Deja fuera el mapa de la galaxia y el árbol de armas"
        ],
        beats: [
          "Pon una nave en pantalla con un número de casco",
          "Pilota, y esquiva o dispara",
          "Usa un solo peligro, con el nombre de la idea cuando la idea lo nombra",
          "Haz que el campo se llene un poco cada pocos segundos",
          "Muestra una puntuación en la misma pantalla",
          "Acaba la partida cuando el casco llega a cero o se agota un temporizador corto",
          "Ofrece una mejora escrita en el código y luego reinicia",
          "Juega una partida y anota lo único que todavía no encaja",
          "Deja fuera el mapa de la galaxia, el comercio y el árbol de armas"
        ]
      },
      puzzle: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Muestra el objetivo en una frase y un tablero pequeño",
          "Implementa un solo tipo de movimiento",
          "Muestra al momento si el movimiento ha servido",
          "Gana dentro de un límite de movimientos",
          "Reinicia el mismo tablero",
          "Añade deshacer y sáltate la tienda de pistas"
        ],
        beats: [
          "Muestra el objetivo en una frase",
          "Dibuja un tablero pequeño",
          "Implementa un solo tipo de movimiento: deslizar, girar o intercambiar",
          "Muestra al momento si ese movimiento ha servido",
          "Gana al llegar al objetivo dentro de un límite de movimientos",
          "Reiniciar devuelve el mismo tablero",
          "Añade deshacer",
          "Juega el puzle y anota lo único que todavía no encaja",
          "Deja fuera el paquete de niveles, el editor y la tienda de pistas"
        ]
      },
      roguelike: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Una sala, el jugador y un tipo de enemigo",
          "Una acción: moverse, golpear o usar el único objeto",
          "Limpiar la sala ofrece una mejora",
          "Tres salas en fila",
          "Perder acaba la partida",
          "La siguiente partida empieza de cero con la misma regla",
          "Deja fuera el pueblo y el árbol de habilidades"
        ],
        beats: [
          "Una sala, el jugador y un tipo de enemigo",
          "Una acción: moverse, golpear o usar el único objeto",
          "Limpiar la sala ofrece una mejora",
          "Esa mejora es el único progreso entre partidas",
          "Coloca tres salas en fila",
          "Perder acaba la partida",
          "La siguiente partida empieza de cero",
          "Juega una partida y anota lo único que todavía no encaja",
          "Deja fuera el pueblo base, el árbol de habilidades y la pantalla de alijo"
        ]
      },
      platformer: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Un tramo corto de suelo, un hueco y el jugador",
          "Izquierda, derecha y salto",
          "Un peligro que cuesta una vida",
          "Una bandera de meta",
          "Tres vidas y el mismo tramo se reinicia",
          "Deja fuera el mapa del mundo y las habilidades"
        ],
        beats: [
          "Un tramo corto de suelo y un hueco",
          "El jugador",
          "Solo izquierda, derecha y salto",
          "Un peligro: un pozo o una patrulla",
          "Tocar la bandera es ganar",
          "Tres vidas y el mismo tramo se reinicia",
          "Sin desbloquear habilidades",
          "Juega el tramo y anota lo único que todavía no encaja",
          "Deja fuera el mapa del mundo, las cinemáticas y las fases de jefe"
        ]
      },
      horror: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Una habitación en penumbra y un objetivo de una frase",
          "Dos o tres puntos con los que interactuar",
          "Una amenaza que se acerca",
          "Sin combate",
          "Una salida para ganar, y derrota si llega la amenaza",
          "Deja fuera fabricar armas y la lista de monstruos"
        ],
        beats: [
          "Una habitación en penumbra",
          "Un objetivo que cabe en una frase",
          "Dos o tres puntos que inspeccionar",
          "Un límite de visión o una luz sencilla",
          "Una amenaza que se acerca si te entretienes o haces ruido",
          "Sin combate y sin cuadrícula de inventario",
          "Ganas al llegar a la salida, o pierdes si llega la amenaza",
          "Juega la habitación una vez y anota lo único que todavía no encaja",
          "Deja fuera el pueblo abierto, fabricar armas y la lista de monstruos"
        ]
      },
      cozy: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Una habitación y un verbo reconfortante",
          "Un medidor que se llena al repetirlo",
          "Una interrupción de sí o no",
          "La sesión acaba al anochecer",
          "Tres sesiones son todo el prototipo",
          "Deja fuera el árbol de habilidades y la ciudad"
        ],
        beats: [
          "Una habitación",
          "Un verbo reconfortante, como remover, regar, colocar o servir",
          "Repetirlo llena un medidor",
          "Una interrupción pequeña con un sí o un no",
          "La sesión acaba al anochecer",
          "Tres sesiones son todo el prototipo",
          "Un fallo no más duro que un vaso derramado o un volver a empezar",
          "Juega una sesión y anota lo único que todavía no encaja",
          "Deja fuera el árbol de habilidades, la ciudad y la hoja de recetas"
        ]
      },
      card: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Diez cartas escritas en el código",
          "Una mano de tres",
          "Juega una carta por el único efecto que lleva escrito",
          "Reacciona un número contrario",
          "La ronda acaba si la baraja se vacía o la puntuación llega al objetivo",
          "Deja fuera abrir sobres y la pantalla de colección"
        ],
        beats: [
          "Diez cartas escritas en el código, cada una un nombre más un efecto",
          "Roba una mano de tres",
          "Juega una carta",
          "Resuelve el único efecto que lleva escrito",
          "Reacciona un número contrario",
          "La ronda acaba cuando la baraja se vacía o la puntuación llega a un objetivo",
          "Sin abrir sobres y sin rangos",
          "Juega una ronda y anota lo único que todavía no encaja",
          "Deja fuera la pantalla de colección, la tienda y el juego en línea"
        ]
      },
      racing: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Un circuito corto y un coche",
          "Girar y acelerar",
          "Un contador de vueltas",
          "Un rival o una línea fantasma",
          "Tres vueltas o un reloj, y luego reinicio",
          "Deja fuera el garaje y la temporada"
        ],
        beats: [
          "Un circuito corto que se ve entero de una vez",
          "Un coche",
          "Girar y acelerar, sin pantalla de ajustes",
          "Un contador de vueltas",
          "Un choque que solo te frena",
          "Un rival o una línea fantasma en el mismo circuito",
          "Tres vueltas o un reloj, y el mismo circuito se reinicia",
          "Juega una carrera y anota lo único que todavía no encaja",
          "Deja fuera el garaje, la temporada y personalizar el coche"
        ]
      },
      shooter: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Una arena y el jugador",
          "Moverse y disparar con un arma",
          "Un puñado de enemigos con un patrón simple",
          "Derrota tras tres impactos",
          "Sobrevive a la oleada",
          "Deja fuera el botín, las clases y una segunda arma"
        ],
        beats: [
          "Una arena",
          "El jugador",
          "Movimiento y un arma",
          "Sin pantalla de recogidas",
          "Un puñado de enemigos que se mueven con un patrón simple",
          "Sobrevive a la oleada, o pierde tras tres impactos",
          "Sin segunda arma",
          "Juega una oleada y anota lo único que todavía no encaja",
          "Deja fuera la campaña, el botín y la elección de clase"
        ]
      },
      rpg: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Una habitación y un recado",
          "Dos opciones con una consecuencia visible",
          "Un número en pantalla: salud, oro o confianza",
          "Ganas al terminar el recado",
          "Pierdes si ese número llega a cero",
          "Deja fuera la cuadrícula de inventario y el grupo"
        ],
        beats: [
          "Una habitación",
          "Una persona con quien hablar, o una puerta",
          "Dos opciones",
          "Una consecuencia que el jugador ve",
          "Cambia una estadística: salud, oro o confianza",
          "Ganas al terminar el recado",
          "Pierdes si ese número llega a cero",
          "Juega el recado y anota lo único que todavía no encaja",
          "Deja fuera la cuadrícula de inventario, el grupo y el árbol de habilidades"
        ]
      },
      tower: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Un camino y tres sitios para torres",
          "Coloca el único tipo de torre",
          "Una fila de enemigos",
          "Monedas y un contador de fugas",
          "Sobrevive a 3 oleadas, o pierde si se cuelan demasiados",
          "Deja fuera el árbol de mejoras y la unidad héroe"
        ],
        beats: [
          "Un camino",
          "Tres sitios donde puede ir una torre",
          "Un tipo de torre",
          "Una fila de enemigos recorre el camino",
          "Las torres cuestan la única moneda",
          "Parar a los enemigos la devuelve",
          "Sobrevive a 3 oleadas, o pierde cuando se cuelan demasiados",
          "Juega las tres oleadas y anota lo único que todavía no encaja",
          "Deja fuera la unidad héroe, el árbol de mejoras y el mapa de campaña"
        ]
      },
      rhythm: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Un carril y una fila de marcas escrita en el código",
          "Una tecla o un toque cuando llega una marca",
          "Los aciertos y los fallos cambian una puntuación",
          "El bucle dura unos 20 segundos y luego un resultado",
          "Deja fuera el editor de partituras y el importador de canciones"
        ],
        beats: [
          "Un ritmo corto mostrado como marcas",
          "Un carril",
          "Pulsa una tecla, o toca la pantalla, cuando llega una marca",
          "Los aciertos y los fallos cambian una puntuación",
          "El bucle dura unos 20 segundos",
          "Luego un resultado",
          "Sin importador de canciones",
          "Juega los 20 segundos y anota lo único que todavía no encaja",
          "Deja fuera el editor de partituras, el rango en línea y la biblioteca musical"
        ]
      },
      stealth: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Una habitación y un guardia con un cono de visión visible",
          "Muévete cuando el cono mira a otro lado",
          "Un botón que esconde al jugador",
          "Un objeto o una puerta como meta",
          "Si te ven, fallas, y el reinicio es inmediato",
          "Deja fuera el combate y la rueda de artilugios"
        ],
        beats: [
          "Una habitación",
          "Un guardia",
          "Un cono de visión que el jugador ve",
          "Muévete cuando el cono mira a otro lado",
          "Un botón esconde al jugador",
          "Llega a un objeto o a una puerta sin que te vean",
          "Si te ven, el intento falla y el reinicio es inmediato",
          "Prueba la habitación una vez y anota lo único que todavía no encaja",
          "Deja fuera el combate, los disfraces y la rueda de artilugios"
        ]
      },
      survival: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Un nodo de recurso y tres huecos de inventario",
          "Convierte ese recurso en un resultado",
          "Un medidor de hambre o de frío que baja",
          "Ganas si el medidor aguanta, pierdes si se vacía",
          "Déjalo en una pantalla",
          "Deja fuera el árbol tecnológico y la cuadrícula de la base"
        ],
        beats: [
          "Una pantalla y un nodo de recurso",
          "Un inventario de tres huecos",
          "Convierte el recurso en un resultado, como un fuego o una comida",
          "El hambre o el frío bajan con el tiempo, en pantalla",
          "Cumple el objetivo antes de que el medidor se vacíe",
          "Victoria si el medidor aguanta",
          "Derrota si se vacía",
          "Juega un intento y anota lo único que todavía no encaja",
          "Deja fuera el árbol tecnológico, los biomas y la cuadrícula de la base"
        ]
      },
      tycoon: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Un mostrador y un tipo de cliente",
          "Una acción que completa un pedido y paga monedas",
          "Las monedas compran la única mejora",
          "El día acaba con un temporizador",
          "Tres días y luego un total",
          "Deja fuera la IA de empleados y la cadena de suministro"
        ],
        beats: [
          "Un mostrador",
          "Un tipo de cliente",
          "Una acción completa un pedido y paga monedas",
          "Las monedas compran la única mejora",
          "Esa mejora cambia un número que se ve",
          "El día acaba con un temporizador",
          "Tres días cortos y luego un total",
          "Juega los tres días y anota lo único que todavía no encaja",
          "Deja fuera la IA de empleados, el modo decoración y la cadena de suministro"
        ]
      },
      mystery: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Una habitación y tres pistas en las que se hace clic",
          "Una lista corta a modo de cuaderno",
          "Una pregunta con dos respuestas",
          "Una acusación de dos opciones",
          "El juego dice si la acusación es correcta",
          "Deja fuera el segundo caso y el analizador de texto"
        ],
        beats: [
          "Una habitación",
          "Tres pistas en las que el jugador puede hacer clic",
          "Cada pista se escribe en una lista corta",
          "Una pregunta con dos respuestas",
          "Elige una solución entre dos opciones",
          "El juego dice si es la correcta",
          "Sin analizador de texto y sin segundo caso",
          "Juega el caso y anota lo único que todavía no encaja",
          "Deja fuera la ciudad de casos, el tablero de pruebas y las voces"
        ]
      },
      fighter: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Dos figuras en un escenario plano",
          "Un ataque y un bloqueo",
          "Una barra de salud, y el asalto acaba cuando una barra se vacía",
          "Un patrón simple para el rival",
          "Al mejor de tres y luego reinicio",
          "Deja fuera el plantel y la lista de movimientos"
        ],
        beats: [
          "Un escenario plano",
          "Dos figuras, y el jugador controla una",
          "Un botón de ataque y un bloqueo",
          "Sin lista de combos",
          "Una barra de salud, y el asalto acaba cuando una barra se vacía",
          "El rival usa un patrón simple",
          "Al mejor de tres en el mismo escenario, y luego un reinicio",
          "Juega un combate y anota lo único que todavía no encaja",
          "Deja fuera el plantel, los supers y la pantalla de movimientos"
        ]
      },
      idle: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Un botón que produce el único recurso",
          "Un ayudante que lo produce despacio",
          "El número sube mientras la página está abierta",
          "Llega a un objetivo para ganar, y un reinicio empieza de cero",
          "Deja fuera el prestigio, los anuncios y una segunda moneda"
        ],
        beats: [
          "Un botón produce el único recurso",
          "El número está en pantalla",
          "Ese recurso contrata al único ayudante",
          "El ayudante lo produce despacio",
          "El número sube mientras la página está abierta",
          "No hay segunda pantalla",
          "Llega a un número objetivo para ganar, y un reinicio empieza de cero",
          "Juega hasta el objetivo y anota lo único que todavía no encaja",
          "Deja fuera el prestigio, los anuncios y una segunda moneda"
        ]
      },
      sports: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Dos bandos en un campo simple",
          "Un verbo para marcar",
          "Un rival que se mueve de forma simple",
          "El primero a 3",
          "El mismo campo se reinicia",
          "Deja fuera la liga y el modo carrera"
        ],
        beats: [
          "Un campo simple",
          "Dos bandos, y el jugador controla una figura",
          "Un verbo, como chutar, lanzar o golpear",
          "Apunta con las teclas o el puntero",
          "El intento entra o falla",
          "El primero a 3 gana",
          "El mismo campo se reinicia, y no hay temporada",
          "Juega hasta 3 y anota lo único que todavía no encaja",
          "Deja fuera la liga, los fichajes y el modo carrera"
        ]
      },
      generic: {
        prompts: [
          "Monta el prototipo de una pantalla",
          "Pon la frase del jugador en pantalla como condición de victoria",
          "Una acción repetida",
          "Un temporizador o un contador de fallos",
          "Una victoria, una derrota y un reinicio en la misma pantalla",
          "Deja fuera el segundo modo y la historia"
        ],
        beats: [
          "Pon la frase del jugador en pantalla como condición de victoria",
          "El jugador repite una acción: moverse, elegir o acertar un pulso",
          "Un temporizador o un contador de fallos hace que esa acción importe",
          "Una victoria vive en la misma pantalla",
          "Una derrota vive en la misma pantalla",
          "Un reinicio",
          "Formas de color o texto, y sin producción de arte",
          "Juega una ronda y anota lo único que todavía no encaja",
          "Deja fuera el segundo modo, el editor de niveles y la historia"
        ]
      }
    }
  };

  if (!root.Spark || !root.Spark.registerLocale) {
    throw new Error("Load /playforge/generator/spark.js before spark-es.js");
  }
  root.Spark.registerLocale("es", es);
})(typeof window !== "undefined" ? window : global);
