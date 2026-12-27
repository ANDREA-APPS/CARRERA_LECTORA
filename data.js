/* ============================================================
   data.js - Bancos de palabras, pseudopalabras, lecturas Lun-Dom
   y traducciones (Català / Castellano) para Carrera Lectora.
   Contenido 100% original inspirado en la progresión silábica
   y estructura de lectura evolutiva (monosílabos -> trabadas ->
   pseudopalabras -> bisílabos -> trisílabos -> textos Lun-Dom).
   ============================================================ */

window.RACE_DATA = {
  i18n: {
    ca: {
      appTitle: 'Carrera Lectora',
      appSubtitle: 'Cada dia més ràpid i segur!',
      langBtnLabel: 'Català',
      caseUpper: 'ABC',
      caseUpperTitle: 'Lletra de pal (majúscules)',
      casePrint: 'abc',
      casePrintTitle: 'Lletra d\'impremta',
      soundOn: 'So activat',
      soundOff: 'Silenci',

      // Tabs
      tabRace: 'Carrera',
      tabRaceDesc: '20 paraules · 5 dies',
      tabSolo: 'Crono Llibre',
      tabSoloDesc: 'Només cronometrar',
      tabWeek: 'Dill - Dium',
      tabWeekDesc: 'Lectura diària',
      tabProgress: 'Evolució',
      tabProgressDesc: 'Rècords i premis',

      // Common timer
      btnStart: 'Inici',
      btnPause: 'Pausa',
      btnResume: 'Seguir',
      btnFinish: 'He acabat!',
      btnSave: 'Guardar temps',
      btnReset: 'Reiniciar',
      timerReady: 'Preparat per córrer!',
      timerRunning: 'Llegint... vinga!',
      timerPaused: 'En pausa',
      timerStopped: 'Molt bé! Guarda el temps',

      // Race tab
      raceTitle: 'El meu repte de 5 dies',
      raceHint: 'Llegeix les mateixes 20 paraules durant 5 dies. Cada dia aniràs més ràpid!',
      levelLabel: 'Nivell:',
      pseudoBadge: 'Paraules inventades',
      customBadge: 'Llista pròpia',
      dayShort: 'Dia',
      dayOfFive: 'Dia {n} de 5',
      cycleDoneBadge: 'Repte completat!',
      sameWordsNote: 'Mateixes 20 paraules',
      newWordsIn: 'Canvien en {n} dies',
      newWordsLastDay: 'Últim dia d\'aquest grup!',
      viewGrid: 'Totes (20)',
      viewFocus: 'Una a una',
      viewRow: 'Per files',
      prevWord: 'Anterior',
      nextWord: 'Següent',
      rowGuideHint: 'Prem una fila per marcar per on vas',
      btnNewCycle: 'Canviar paraules',
      btnNextCycle: 'Següent repte (20 noves)',
      btnCustomWords: 'Les meves 20',
      btnRepeatToday: 'Repetir el Dia {n}',
      saveAsDay: 'Guardar com a Dia {n}',
      alreadyTodayMsg: 'Avui ja has fet una carrera. Pots millorar el temps d\'avui o avançar al següent dia!',
      btnImproveDay: 'Millorar Dia {n}',
      btnAdvanceDay: 'Guardar com a Dia {n}',
      bestTime: 'Millor',
      firstTime: 'Dia 1',
      improvement: 'Millora',
      wpmUnit: 'PPM',
      wordsCountUnit: 'paraules',
      tipLabel: 'Joc extra',
      cycleChartTitle: 'Evolució d\'aquests 5 dies',
      cycleChartEmpty: 'Quan acabis el Dia 1 veuràs aquí les teves barres!',

      // Solo timer tab
      soloTitle: 'Cronòmetre per al llibre',
      soloHint: 'Fes-lo servir amb "Llegim amb lletra de pal" o qualsevol conte. Cronometra i guarda el temps!',
      soloTagLabel: 'Què has llegit?',
      soloTags: ['Monosílabs', 'Bisílabs', 'Pseudoparaules', 'Lectura', 'Conte', 'Llibre'],
      soloNotePlaceholder: 'Ex: Pàgina 8 o títol del conte (opcional)',
      soloWordsPlaceholder: 'Núm. de paraules (opcional, per calcular PPM)',
      soloSavedTitle: 'Últims temps amb el llibre',
      soloEmpty: 'Encara no has guardat cap lectura amb llibre.',
      soloSavedToast: 'Temps guardat! Genial!',

      // Week reading tab
      weekTitle: 'Lectura de dilluns a diumenge',
      weekHint: 'Cada dia una miqueta més llarga. Al marge dret hi ha el número acumulat de paraules.',
      weekSelect1: 'Setmana 1 · Aventures al pati',
      weekSelect2: 'Setmana 2 · Màgia i humor',
      daysShort: ['Dl', 'Dm', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'],
      daysFull: ['Dilluns', 'Dimarts', 'Dimecres', 'Dijous', 'Divendres', 'Dissabte', 'Diumenge'],
      storyWordsBadge: 'Text de {n} paraules',
      storyQuestionLabel: 'Pensa i explica en veu alta',
      storyToggleCounts: 'Comptador',
      storyBest: 'Millor temps',
      storyDone: 'Llegit!',
      storySavedToast: 'Lectura guardada! {ppm} PPM',
      storyAttemptsTitle: 'Els meus temps en aquesta lectura',

      // Progress tab
      progTitle: 'La meva evolució lectora',
      statRaces: 'Carreres fetes',
      statCycles: 'Reptes de 5 dies',
      statBestWpm: 'Rècord PPM',
      statBookTime: 'Temps llibre',
      medalsTitle: 'Les meves medalles',
      medalFirst: 'Primera carrera',
      medalFirstDesc: 'Has completat el teu primer cronòmetre!',
      medalFaster: 'Més veloç',
      medalFasterDesc: 'Has superat el teu temps anterior!',
      medalCycle: 'Campió de 5 dies',
      medalCycleDesc: 'Has completat un cicle sencer de 5 dies!',
      medalBook: 'Ratolí de biblioteca',
      medalBookDesc: 'Has cronometrat 3 lectures amb llibre!',
      medalWeek: 'Setmana completa',
      medalWeekDesc: 'Has llegit tots 7 dies d\'una setmana!',
      medalTen: 'Turbo lector',
      medalTenDesc: '10 o més carreres guardades!',
      cyclesHistoryTitle: 'Reptes de 5 dies completats',
      cyclesHistoryEmpty: 'Completa els 5 dies d\'una carrera per veure la comparativa!',
      allHistoryTitle: 'Historial de temps',
      filterAll: 'Tot',
      filterRace: 'Carrera',
      filterSolo: 'Llibre',
      filterWeek: 'Lun-Dom',
      historyEmpty: 'Encara no hi ha registres aquí.',
      deleteConfirm: 'Vols esborrar aquest registre?',
      newCycleConfirm: 'Vols canviar les 20 paraules ara i començar un nou cicle de 5 dies?',

      // Parent / custom modal
      parentToolsTitle: 'Racó de famílies',
      customModalTitle: 'Posar les meves 20 paraules',
      customModalDesc: 'Escriu o enganxa paraules separades per comes o espais (ex. d\'una pàgina del llibre). Si en poses més de 20, s\'agafaran les primeres 20.',
      customModalPlaceholder: 'Ex: PA, SOL, COL, OU, ULL, DAU, NEN, NIU, NAS, PEU...',
      customModalSave: 'Començar repte amb aquestes paraules',
      customModalError: 'Escriu almenys 5 paraules (idealment 20).',
      exportData: 'Descarregar còpia de seguretat',
      importData: 'Restaurar còpia',
      resetAll: 'Esborrar totes les dades',
      resetAllConfirm: 'Segur que vols esborrar tots els temps i medalles? Aquesta acció no es pot desfer.',
      importSuccess: 'Còpia restaurada correctament!',
      importError: 'Aquest fitxer no és una còpia vàlida.',
      close: 'Tancar',
      cancel: 'Cancel·lar',

      // Celebration modal
      celebTitle: 'Genial!',
      celebRecordTitle: 'NOU RÈCORD!',
      celebCycleTitle: 'REPTE DE 5 DIES COMPLETAT!',
      celebDiffFaster: 'Has trigat {s} menys que l\'última vegada!',
      celebDiffFirst: 'Gran marca per començar!',
      celebDiffSame: 'Mateix temps! Súper constant!',
      celebDiffSlower: 'Molt bona lectura! Demà baixaràs encara més!',
      celebCycleSummary: 'Del Dia 1 ({t1}) al Dia 5 ({t5}): {diff}!',
      celebCycleFasterWord: '{s} més ràpid',
      celebCycleKeep: 'Seguim millorant!',
      celebBtnOk: 'Genial!',
      celebBtnNewCycle: 'Noves 20 paraules!'
    },

    es: {
      appTitle: 'Carrera Lectora',
      appSubtitle: '¡Cada día más rápido y seguro!',
      langBtnLabel: 'Castellano',
      caseUpper: 'ABC',
      caseUpperTitle: 'Letra de palo (mayúsculas)',
      casePrint: 'abc',
      casePrintTitle: 'Letra de imprenta',
      soundOn: 'Sonido activo',
      soundOff: 'Silencio',

      // Tabs
      tabRace: 'Carrera',
      tabRaceDesc: '20 palabras · 5 días',
      tabSolo: 'Crono Libro',
      tabSoloDesc: 'Solo cronometrar',
      tabWeek: 'Lun - Dom',
      tabWeekDesc: 'Lectura diaria',
      tabProgress: 'Evolución',
      tabProgressDesc: 'Récords y premios',

      // Common timer
      btnStart: 'Inicio',
      btnPause: 'Pausa',
      btnResume: 'Seguir',
      btnFinish: '¡He terminado!',
      btnSave: 'Guardar tiempo',
      btnReset: 'Reiniciar',
      timerReady: '¡Listo para correr!',
      timerRunning: 'Leyendo... ¡vamos!',
      timerPaused: 'En pausa',
      timerStopped: '¡Muy bien! Guarda el tiempo',

      // Race tab
      raceTitle: 'Mi reto de 5 días',
      raceHint: 'Lee las mismas 20 palabras durante 5 días. ¡Cada día irás más rápido!',
      levelLabel: 'Nivel:',
      pseudoBadge: 'Palabras inventadas',
      customBadge: 'Lista propia',
      dayShort: 'Día',
      dayOfFive: 'Día {n} de 5',
      cycleDoneBadge: '¡Reto completado!',
      sameWordsNote: 'Mismas 20 palabras',
      newWordsIn: 'Cambian en {n} días',
      newWordsLastDay: '¡Último día de este grupo!',
      viewGrid: 'Todas (20)',
      viewFocus: 'Una a una',
      viewRow: 'Por filas',
      prevWord: 'Anterior',
      nextWord: 'Siguiente',
      rowGuideHint: 'Pulsa una fila para marcar por dónde vas',
      btnNewCycle: 'Cambiar palabras',
      btnNextCycle: 'Siguiente reto (20 nuevas)',
      btnCustomWords: 'Mis 20',
      btnRepeatToday: 'Repetir el Día {n}',
      saveAsDay: 'Guardar como Día {n}',
      alreadyTodayMsg: 'Hoy ya has hecho una carrera. ¡Puedes mejorar el tiempo de hoy o avanzar al siguiente día!',
      btnImproveDay: 'Mejorar Día {n}',
      btnAdvanceDay: 'Guardar como Día {n}',
      bestTime: 'Mejor',
      firstTime: 'Día 1',
      improvement: 'Mejora',
      wpmUnit: 'PPM',
      wordsCountUnit: 'palabras',
      tipLabel: 'Juego extra',
      cycleChartTitle: 'Evolución de estos 5 días',
      cycleChartEmpty: '¡Cuando termines el Día 1 verás aquí tus barras!',

      // Solo timer tab
      soloTitle: 'Cronómetro para el libro',
      soloHint: 'Úsalo con "Llegim amb lletra de pal" o cualquier cuento. ¡Cronometra y guarda el tiempo!',
      soloTagLabel: '¿Qué has leído?',
      soloTags: ['Monosílabos', 'Bisílabos', 'Pseudopalabras', 'Lectura', 'Cuento', 'Libro'],
      soloNotePlaceholder: 'Ej: Página 8 o título del cuento (opcional)',
      soloWordsPlaceholder: 'Núm. de palabras (opcional, para calcular PPM)',
      soloSavedTitle: 'Últimos tiempos con el libro',
      soloEmpty: 'Todavía no has guardado ninguna lectura con libro.',
      soloSavedToast: '¡Tiempo guardado! ¡Genial!',

      // Week reading tab
      weekTitle: 'Lectura de lunes a domingo',
      weekHint: 'Cada día un poquito más larga. En el margen derecho tienes el número acumulado de palabras.',
      weekSelect1: 'Semana 1 · Aventuras en el patio',
      weekSelect2: 'Semana 2 · Magia y humor',
      daysShort: ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'],
      daysFull: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
      storyWordsBadge: 'Texto de {n} palabras',
      storyQuestionLabel: 'Piensa y cuéntalo en voz alta',
      storyToggleCounts: 'Contador',
      storyBest: 'Mejor tiempo',
      storyDone: '¡Leído!',
      storySavedToast: '¡Lectura guardada! {ppm} PPM',
      storyAttemptsTitle: 'Mis tiempos en esta lectura',

      // Progress tab
      progTitle: 'Mi evolución lectora',
      statRaces: 'Carreras hechas',
      statCycles: 'Retos de 5 días',
      statBestWpm: 'Récord PPM',
      statBookTime: 'Tiempo libro',
      medalsTitle: 'Mis medallas',
      medalFirst: 'Primera carrera',
      medalFirstDesc: '¡Has completado tu primer cronómetro!',
      medalFaster: 'Más veloz',
      medalFasterDesc: '¡Has superado tu tiempo anterior!',
      medalCycle: 'Campeón de 5 días',
      medalCycleDesc: '¡Has completado un ciclo entero de 5 días!',
      medalBook: 'Ratón de biblioteca',
      medalBookDesc: '¡Has cronometrado 3 lecturas con libro!',
      medalWeek: 'Semana completa',
      medalWeekDesc: '¡Has leído los 7 días de una semana!',
      medalTen: 'Turbo lector',
      medalTenDesc: '¡10 o más carreras guardadas!',
      cyclesHistoryTitle: 'Retos de 5 días completados',
      cyclesHistoryEmpty: '¡Completa los 5 días de una carrera para ver la comparativa!',
      allHistoryTitle: 'Historial de tiempos',
      filterAll: 'Todo',
      filterRace: 'Carrera',
      filterSolo: 'Libro',
      filterWeek: 'Lun-Dom',
      historyEmpty: 'Todavía no hay registros aquí.',
      deleteConfirm: '¿Quieres borrar este registro?',
      newCycleConfirm: '¿Quieres cambiar las 20 palabras ahora y empezar un nuevo ciclo de 5 días?',

      // Parent / custom modal
      parentToolsTitle: 'Rincón de familias',
      customModalTitle: 'Poner mis 20 palabras',
      customModalDesc: 'Escribe o pega palabras separadas por comas o espacios (ej. de una página del libro). Si pones más de 20, se cogerán las primeras 20.',
      customModalPlaceholder: 'Ej: SOL, MAR, PAN, LUZ, FLOR, TREN, GATO, CASA...',
      customModalSave: 'Empezar reto con estas palabras',
      customModalError: 'Escribe al menos 5 palabras (idealmente 20).',
      exportData: 'Descargar copia de seguridad',
      importData: 'Restaurar copia',
      resetAll: 'Borrar todos los datos',
      resetAllConfirm: '¿Seguro que quieres borrar todos los tiempos y medallas? Esta acción no se puede deshacer.',
      importSuccess: '¡Copia restaurada correctamente!',
      importError: 'Este archivo no es una copia válida.',
      close: 'Cerrar',
      cancel: 'Cancelar',

      // Celebration modal
      celebTitle: '¡Genial!',
      celebRecordTitle: '¡NUEVO RÉCORD!',
      celebCycleTitle: '¡RETO DE 5 DÍAS COMPLETADO!',
      celebDiffFaster: '¡Has tardado {s} menos que la última vez!',
      celebDiffFirst: '¡Gran marca para empezar!',
      celebDiffSame: '¡Mismo tiempo! ¡Súper constante!',
      celebDiffSlower: '¡Muy buena lectura! ¡Mañana bajarás aún más!',
      celebCycleSummary: 'Del Día 1 ({t1}) al Día 5 ({t5}): {diff}!',
      celebCycleFasterWord: '{s} más rápido',
      celebCycleKeep: '¡Seguimos mejorando!',
      celebBtnOk: '¡Genial!',
      celebBtnNewCycle: '¡Nuevas 20 palabras!'
    }
  },

  levels: [
    {
      id: 1,
      theme: 'blue',
      isPseudo: false,
      name: { ca: '1 · Monosílabs senzills', es: '1 · Monosílabos sencillos' },
      shortName: { ca: 'Monosílabs', es: 'Monosílabos' },
      tip: {
        ca: 'Busca dues paraules d\'aquesta llista que rimin o que comencin per la mateixa lletra.',
        es: 'Busca dos palabras de esta lista que rimen o que empiecen por la misma letra.'
      },
      words: {
        ca: [
          'PA', 'SOL', 'COL', 'OU', 'ULL', 'DAU', 'VI', 'UN', 'MÀ', 'OS',
          'MÓN', 'DIT', 'JOC', 'MOS', 'ALL', 'OR', 'POU', 'NEN', 'NIU', 'NAS',
          'NOU', 'VEU', 'NUS', 'PEU', 'PIC', 'PAL', 'POT', 'SAL', 'SUC', 'SIS',
          'SET', 'MAR', 'MEL', 'MAL', 'FIL', 'FOC', 'FAR', 'FUM', 'GOT', 'GAT',
          'COS', 'CUC', 'DEU', 'DOS', 'TOT', 'SEU', 'MEU', 'GEL', 'PÈL', 'BOU'
        ],
        es: [
          'SOL', 'PAN', 'SAL', 'MAR', 'LUZ', 'VOZ', 'PEZ', 'PAZ', 'DOS', 'MES',
          'MIL', 'GOL', 'COL', 'SUR', 'CAL', 'MAL', 'PIE', 'VEZ', 'NO', 'SÍ',
          'RED', 'REY', 'LEY', 'HOY', 'SOY', 'VOY', 'DAR', 'VER', 'SER', 'IR',
          'FIN', 'GAS', 'TOS', 'SON', 'DON', 'RON', 'PON', 'VEN', 'TAN', 'VAN',
          'MUY', 'HAY', 'YO', 'TÚ', 'MI', 'SU', 'TÉ', 'SÉ', 'FE', 'VA'
        ]
      }
    },
    {
      id: 2,
      theme: 'teal',
      isPseudo: false,
      name: { ca: '2 · Monosílabs amb trabades', es: '2 · Monosílabos con trabadas' },
      shortName: { ca: 'Mono. trab.', es: 'Mono. trab.' },
      tip: {
        ca: 'Quines paraules tenen dues consonants juntes al principi? Assenyala-les amb el dit!',
        es: '¿Qué palabras tienen cuatro o más letras? ¡Señálalas con el dedo!'
      },
      words: {
        ca: [
          'TRONC', 'TRIST', 'TREN', 'BLAT', 'BLAU', 'BLANC', 'GALL', 'GRIS', 'CLAU', 'FLOR',
          'FONT', 'LLIT', 'LLET', 'LLOP', 'LLAÇ', 'LLAMP', 'LLAC', 'LLUM', 'DRAC', 'PONT',
          'PORC', 'SERP', 'SANG', 'VERD', 'VENT', 'CAMP', 'COR', 'FORT', 'MORT', 'PORT',
          'SORT', 'BANC', 'BOSC', 'CASC', 'DENT', 'GENT', 'LENT', 'NEU', 'PER', 'PLOU',
          'PRAT', 'SANT', 'SOTA', 'TRES', 'VUIT', 'CINC', 'BOIG', 'FULL', 'POLL', 'CARN'
        ],
        es: [
          'TREN', 'FLOR', 'CRUZ', 'GRIS', 'TRES', 'PLAN', 'CLUB', 'CLAN', 'BLOC', 'FLAN',
          'FRÍO', 'TRÍO', 'CRÍA', 'PROA', 'PIEL', 'MIEL', 'HIEL', 'FIEL', 'CIEN', 'BIEN',
          'DIOS', 'PIES', 'BUEY', 'SEIS', 'DIEZ', 'SIEN', 'JUEZ', 'PUES', 'CRIN', 'GRÚA',
          'GOLF', 'SURF', 'VALS', 'CHEF', 'ZINC', 'DÚO', 'RÍO', 'DÍA', 'TÍO', 'MÍO',
          'TUL', 'NUEVO', 'BRISA', 'PLUMA', 'GLOBO', 'CLASE', 'BRAZO', 'PRISA', 'FRUTA', 'GRANO'
        ]
      }
    },
    {
      id: 3,
      theme: 'mint',
      isPseudo: true,
      name: { ca: '3 · Monosílabs inventats', es: '3 · Monosílabos inventados' },
      shortName: { ca: 'Pseudo 1', es: 'Pseudo 1' },
      tip: {
        ca: 'Són paraules inventades! Llegeix-les de pressa i inventa què voldria dir una d\'elles.',
        es: '¡Son palabras inventadas! Léelas deprisa e inventa qué significaría una de ellas.'
      },
      words: {
        ca: [
          'GLOS', 'LET', 'FOR', 'HOU', 'ROU', 'DI', 'VAI', 'AR', 'XU', 'BER',
          'CUR', 'XAM', 'NYA', 'LLE', 'SEL', 'CLIS', 'FOI', 'NAC', 'BRA', 'CER',
          'DU', 'BI', 'XE', 'BRIT', 'MELL', 'ZE', 'BOI', 'FEN', 'CAI', 'BRE',
          'CEN', 'UM', 'FU', 'GA', 'BU', 'CI', 'MIR', 'RI', 'CAT', 'BLOU',
          'CRA', 'GROT', 'GAR', 'LLOU', 'QUA', 'FRI', 'DRA', 'PROC', 'DOR', 'TRE'
        ],
        es: [
          'GLOS', 'LET', 'FOR', 'ROU', 'DI', 'VAI', 'AR', 'BER', 'CUR', 'ZAM',
          'LAN', 'SEL', 'CLIS', 'FOL', 'NAC', 'BRA', 'CER', 'DU', 'BI', 'BRI',
          'MEL', 'ZO', 'BOI', 'FEN', 'CAI', 'BRE', 'CEN', 'UM', 'FU', 'GA',
          'BU', 'CI', 'MIR', 'RI', 'TRO', 'BLAN', 'CRA', 'GROT', 'GAR', 'PLON',
          'FRA', 'DRA', 'PROC', 'DOR', 'TRE', 'VUL', 'SIF', 'NEL', 'QUIM', 'CHOL'
        ]
      }
    },
    {
      id: 4,
      theme: 'pink',
      isPseudo: false,
      name: { ca: '4 · Bisílabs senzills', es: '4 · Bisílabos sencillos' },
      shortName: { ca: 'Bisílabs', es: 'Bisílabos' },
      tip: {
        ca: 'Fes un cop d\'ull: digues una paraula de la llista que sigui una cosa que pots tocar.',
        es: 'Echa un vistazo: di una palabra de la lista que sea algo que puedas tocar.'
      },
      words: {
        ca: [
          'CASA', 'LLUNA', 'POMA', 'PERA', 'BOLA', 'NINA', 'ROBA', 'SOFÀ', 'TAULA', 'BOTA',
          'CAMA', 'LUPA', 'MAPA', 'PALA', 'POTA', 'ROCA', 'ROSA', 'SOPA', 'TACA', 'VACA',
          'VIDA', 'DATA', 'FADA', 'FOCA', 'GOTA', 'HORA', 'BOCA', 'LATA', 'MAMA', 'PAPA',
          'MONO', 'MULA', 'MOTO', 'NENA', 'NOTA', 'COLA', 'PESA', 'PILA', 'PIPA', 'GOMA',
          'POLO', 'RATA', 'RIMA', 'SALA', 'DUNA', 'SEDA', 'TAPA', 'TELA', 'TINA', 'VOLA'
        ],
        es: [
          'CASA', 'LUNA', 'PATO', 'GATO', 'MESA', 'SOPA', 'BOLA', 'PALA', 'ROSA', 'VACA',
          'FOCA', 'LUPA', 'MAPA', 'PELO', 'MANO', 'DEDO', 'BOCA', 'COLA', 'RANA', 'RAMA',
          'RATA', 'LATA', 'TAPA', 'TELA', 'VELA', 'PILA', 'PIÑA', 'PIPA', 'SALA', 'SACO',
          'SEDA', 'SETA', 'TINA', 'TOMA', 'TORO', 'VASO', 'DUNA', 'VIDA', 'YOYO', 'ZUMO',
          'BEBÉ', 'BOTA', 'CAMA', 'CODO', 'COPA', 'CUNA', 'DADO', 'FARO', 'FOTO', 'GOMA'
        ]
      }
    },
    {
      id: 5,
      theme: 'purple',
      isPseudo: false,
      name: { ca: '5 · Bisílabs amb dificultat', es: '5 · Bisílabos con dificultad' },
      shortName: { ca: 'Bisíl. dif.', es: 'Bisíl. dif.' },
      tip: {
        ca: 'Fixa\'t en les síl·labes amb dues lletres especials (LL, NY, QU, GU, BR, PL, TR, TX).',
        es: 'Fíjate en las sílabas con letras especiales (LL, Ñ, QU, GU, CH, BR, PL, TR, FR).'
      },
      words: {
        ca: [
          'BRUIXA', 'PLOMA', 'COLLA', 'LLAPIS', 'LLIBRE', 'ARBRE', 'FLAUTA', 'GLOBUS', 'DRAGÓ', 'PINYA',
          'CANYA', 'BANY', 'LLUNY', 'QUINA', 'QUATRE', 'GUANT', 'GUINEU', 'COTXE', 'DESPATX', 'PLATJA',
          'CARRER', 'PARRA', 'SORRA', 'TORRE', 'GORRA', 'FERRO', 'CARRO', 'MORRO', 'SERRA', 'TERRA',
          'NEGRE', 'TIGRE', 'MAGRE', 'SOGRE', 'VINYA', 'CONTA', 'PUNTA', 'CARTA', 'PORTA', 'TORTA',
          'BRASA', 'PASTA', 'COSTA', 'FESTA', 'PRESTA', 'LLISTA', 'PISTA', 'FLAMA', 'CRIDA', 'GRATA'
        ],
        es: [
          'BRUJA', 'PLUMA', 'POLLO', 'LLAVE', 'LIBRO', 'ÁRBOL', 'FLAUTA', 'GLOBO', 'DRAGÓN', 'PIÑA',
          'CAÑA', 'NIÑO', 'LEÑA', 'QUESO', 'QUEMA', 'GUANTE', 'GUERRA', 'COCHE', 'NOCHE', 'LECHE',
          'PLAYA', 'PERRO', 'GORRA', 'TORRE', 'CARRO', 'HIERRO', 'TIERRA', 'TIGRE', 'NEGRO', 'SANGRE',
          'CARTA', 'TORTA', 'PORTA', 'PLAZA', 'FIESTA', 'PASTA', 'COSTA', 'LISTA', 'PISTA', 'BARCO',
          'CIRCO', 'CHICO', 'CHICA', 'TECHO', 'PECHO', 'BICHO', 'FLECHA', 'PLATO', 'PRIMO', 'FRUTA'
        ]
      }
    },
    {
      id: 6,
      theme: 'peach',
      isPseudo: true,
      name: { ca: '6 · Bisílabs inventats', es: '6 · Bisílabos inventados' },
      shortName: { ca: 'Pseudo 2', es: 'Pseudo 2' },
      tip: {
        ca: 'Tria una paraula inventada i lletreja-la en veu alta! Després prova de canviar-li una vocal.',
        es: 'Elige una palabra inventada y ¡deletreála en voz alta! Luego prueba a cambiarle una vocal.'
      },
      words: {
        ca: [
          'NACA', 'PEMA', 'LEMIR', 'RISOR', 'PLIMA', 'PINYUT', 'BAMA', 'RAMIT', 'MELA', 'MISCA',
          'NETXA', 'TINAT', 'XILA', 'DETAL', 'BODOL', 'FELA', 'XIMI', 'NINUT', 'MINYA', 'PICU',
          'DEMÍ', 'BOSSI', 'SATA', 'TUTOT', 'SIPÓ', 'MOMI', 'PIGUER', 'QUETÓ', 'BETÓ', 'NERA',
          'FUSCA', 'GORA', 'CECO', 'ESCOL', 'LANYA', 'LUMA', 'SELAT', 'QUILA', 'GUIMA', 'DILA',
          'LLUPIT', 'PUPAT', 'TILTA', 'CATOR', 'CLATA', 'CROTI', 'COCAU', 'GONSA', 'PATUC', 'QUITRE'
        ],
        es: [
          'NACA', 'PEMA', 'LEMIR', 'RISOR', 'PLIMA', 'PIÑUT', 'BAMA', 'RAMIT', 'MELA', 'MISCA',
          'NECHA', 'TINAT', 'CHILA', 'DETAL', 'BODOL', 'FELA', 'CHIMI', 'NINUT', 'MIÑA', 'PICU',
          'DEMÍ', 'BOSSI', 'SATA', 'TUTOT', 'SIPÓ', 'MOMI', 'PIGUER', 'QUETÓ', 'BETÓ', 'NERA',
          'FUSCA', 'GORA', 'CECO', 'ESCOL', 'LAÑA', 'LUMA', 'SELAT', 'QUILA', 'GUIMA', 'DILA',
          'LLUPIT', 'PUPAT', 'TILTA', 'CATOR', 'CLATA', 'CROTI', 'COCAU', 'GONSA', 'PATUC', 'QUITRE'
        ]
      }
    },
    {
      id: 7,
      theme: 'yellow',
      isPseudo: false,
      name: { ca: '7 · Trisílabs i llargues', es: '7 · Trisílabos y largas' },
      shortName: { ca: 'Trisílabs', es: 'Trisílabos' },
      tip: {
        ca: 'Abans de llegir, divideix amb palmades dues paraules llargues en síl·labes.',
        es: 'Antes de leer, separa con palmadas dos palabras largas en sílabas.'
      },
      words: {
        ca: [
          'PILOTA', 'SABATA', 'CAMISA', 'TOMÀQUET', 'PASTÍS', 'ESTRELLA', 'FINESTRA', 'MONTANYA', 'MADUIXA', 'TARONJA',
          'PLÀTAN', 'PATATA', 'ESCOLA', 'MOTXILLA', 'LLIBRETA', 'ESTUDI', 'MÚSICA', 'GUITARRA', 'TROMPETA', 'CABANA',
          'GALETA', 'XOCOLATA', 'CARAMEL', 'GELAT', 'ENTREPÀ', 'PIJAMA', 'PANTALÓ', 'SABATÓ', 'PARAIGUA', 'CALAIX',
          'COIXÍ', 'MANTA', 'CADIRA', 'ARMARI', 'CUINA', 'BALCÓ', 'JARDÍ', 'GIRAFA', 'ELEFANT', 'TORTUGA',
          'CAVALL', 'CONILL', 'GALLINA', 'CANGUR', 'FORMIGA', 'ABELLA', 'CARAGOL', 'PAPALLONA', 'COET', 'PLANETA'
        ],
        es: [
          'PELOTA', 'ZAPATO', 'CAMISA', 'TOMATE', 'PASTEL', 'ESTRELLA', 'VENTANA', 'MONTAÑA', 'NARANJA', 'PLATANO',
          'PATATA', 'ESCUELA', 'MOCHILA', 'LIBRETA', 'MUSICA', 'GUITARRA', 'TROMPETA', 'CABAÑA', 'GALLETA', 'CHOCOLATE',
          'CARAMELO', 'HELADO', 'PIJAMA', 'PANTALON', 'PARAGUAS', 'CAJON', 'COJIN', 'SILLA', 'ARMARIO', 'COCINA',
          'BALCON', 'JARDIN', 'JIRAFA', 'ELEFANTE', 'TORTUGA', 'CABALLO', 'CONEJO', 'GALLINA', 'CANGURO', 'HORMIGA',
          'ABEJA', 'CARACOL', 'MARIPOSA', 'COHETE', 'PLANETA', 'DINOSAURIO', 'VENTILADOR', 'CAMIONETA', 'CALENDARIO', 'SOMBRERO'
        ]
      }
    },
    {
      id: 8,
      theme: 'gold',
      isPseudo: false,
      name: { ca: '8 · ⭐ Sons clau (C/G/J + trabades)', es: '8 · ⭐ Sonidos clave (C/G/J + trabadas)' },
      shortName: { ca: '⭐ Sons clau', es: '⭐ Sonidos' },
      tip: {
        ca: 'Fixa\'t en com sona la G amb E/I (GENER, GENT, GEGANT) i la C amb E/I (CINC, CIUTAT), i fes les trabades (TR, PL, BL) d\'un sol cop de veu!',
        es: 'Fíjate en cómo suena la G con E/I (GENTE, GIGANTE), la C con E/I (CINCO, CIUDAD) y las trabadas (TR, PL, BL) ¡de un solo golpe de voz!'
      },
      words: {
        ca: [
          'GENER', 'CINC', 'GEL', 'JOC', 'GIRAR', 'GIRAFA', 'CINEMA', 'CIUTAT', 'CIGONYA', 'JARDÍ',
          'JOGUINA', 'JOVE', 'GENT', 'GEGANT', 'TRENTA', 'TREN', 'TRONC', 'TRES', 'MOLT', 'FORT',
          'SALT', 'ALT', 'PONT', 'FONT', 'VENT', 'DENT', 'BLANC', 'BANC', 'SANG', 'ESPECIAL',
          'ESCOLA', 'ESTEL', 'PASTÍS', 'PAU', 'PRIMER', 'BLAU', 'PLATA', 'FLOR', 'DRAC', 'VERD',
          'GERMÀ', 'MÀGIA', 'PÀGINA', 'CASTELL', 'PORT', 'SORT', 'TARDA', 'MARC', 'ROGER', 'LLUNY'
        ],
        es: [
          'ENERO', 'CINCO', 'GENTE', 'GIGANTE', 'JIRAFA', 'JARDÍN', 'JUGUETE', 'JOVEN', 'GEMA', 'MAGIA',
          'PÁGINA', 'CIUDAD', 'CINE', 'CEREZA', 'CIGÜEÑA', 'TREINTA', 'TREN', 'TRONCO', 'TRES', 'SALTO',
          'ALTO', 'PUENTE', 'FUENTE', 'VIENTO', 'DIENTE', 'BLANCO', 'BANCO', 'SANGRE', 'ESPECIAL', 'ESCUELA',
          'PASTEL', 'PAZ', 'PRIMO', 'PLATA', 'FLOR', 'DRAGÓN', 'VERDE', 'MUNDO', 'LEJOS', 'HERMANO',
          'GENIO', 'GIRAR', 'TIJERA', 'COGER', 'TARDE', 'SUERTE', 'PARTE', 'CUENTO', 'CARTA', 'CESTA'
        ]
      }
    },
    {
      id: 9,
      theme: 'blue',
      isPseudo: false,
      name: { ca: '9 · 🪞 b / d / p / q (impremta)', es: '9 · 🪞 b / d / p / q (imprenta)' },
      shortName: { ca: '🪞 b/d/p/q', es: '🪞 b/d/p/q' },
      tip: {
        ca: 'Prova el botó "abc" (impremta)! Fixa\'t on va la panxa de la b, d, p i q abans de dir la paraula.',
        es: '¡Prueba el botón "abc" (imprenta)! Fíjate hacia dónde va la barriga de la b, d, p y q antes de leer.'
      },
      words: {
        ca: [
          'QUE', 'QUIN', 'QUINA', 'QUATRE', 'QUADRE', 'LLIBRE', 'JOC', 'JOVE', 'PEU', 'POT',
          'POU', 'POMA', 'PERA', 'PALA', 'PATA', 'PORTA', 'POBLE', 'PLOMA', 'PLATA', 'PEDRA',
          'BOCA', 'BOTA', 'BOLA', 'BATA', 'BOSC', 'BANC', 'BARCA', 'BRAÇ', 'BLAT', 'BLANC',
          'DAU', 'DIT', 'DIA', 'DINS', 'DUES', 'DATA', 'DOBLE', 'DRAC', 'DIBUIX', 'DENT',
          'LLOP', 'LLIT', 'LLAC', 'LLET', 'BALL', 'BODA', 'PAU', 'PRAT', 'PART', 'BOIG'
        ],
        es: [
          'QUE', 'QUIEN', 'QUESO', 'QUEMA', 'PARQUE', 'QUEDAR', 'LIBRO', 'JUEGO', 'JUGAR', 'PEQUEÑO',
          'BOCA', 'BODA', 'BOTA', 'BOLA', 'BEBÉ', 'BALÓN', 'BARCO', 'BLANCO', 'BOSQUE', 'BRAZO',
          'DADO', 'DEDO', 'DÍA', 'DOS', 'DUDA', 'DOBLE', 'DIBUJO', 'DAMA', 'DIENTE', 'DRAGÓN',
          'PATA', 'PATO', 'PELO', 'PERRO', 'POCO', 'PALA', 'PUERTA', 'PUENTE', 'PIEDRA', 'PLUMA',
          'POLLO', 'PLAYA', 'PRADO', 'PÁJARO', 'BROMA', 'BRUJA', 'BANDA', 'PANDA', 'BALA', 'BÚHO'
        ]
      }
    }
  ],

  // Semanas de lectura Lun -> Dom (de menos a más palabras, con pregunta bombilla 💡)
  // Cada texto es 100% original y bilingüe.
  weeks: [
    {
      id: 'w1',
      name: { ca: 'Setmana 1 · Aventures al pati', es: 'Semana 1 · Aventuras en el patio' },
      stories: [
        // Lunes (~28 palabras)
        {
          dayIndex: 0,
          color: 'blue',
          title: { ca: 'EL MEU GAT', es: 'MI GATO' },
          text: {
            ca: 'TINC UN GAT QUE ES DIU LLUNA. LI AGRADA DORMIR AL SOFÀ DEL MENJADOR. QUAN ARRIBO DE L\'ESCOLA, CORRENT EM PORTA LA SEVA PILOTA BLAVA.',
            es: 'TENGO UN GATO QUE SE LLAMA LUNA. LE GUSTA DORMIR EN EL SOFÁ DEL SALÓN. CUANDO LLEGO DEL COLEGIO, CORRIENDO ME TRAE SU PELOTA AZUL.'
          },
          question: {
            ca: 'Quin joc faries tu amb el gat Lluna?',
            es: '¿A qué juego jugarías tú con el gato Luna?'
          }
        },
        // Martes (~44 palabras)
        {
          dayIndex: 1,
          color: 'teal',
          title: { ca: 'EL NÚVOL DORMILÓ', es: 'LA NUBE DORMILONA' },
          text: {
            ca: 'UN NÚVOL PETIT ESTAVA MOLT CANSAT DE VOLAR TOT EL DIA. VA BAIXAR A POC A POC FINS A UN TURÓ VERD I ES VA QUEDAR ADORMIT. QUAN ES VA DESPERTAR, ELS OCELLS LI HAVIEN PORTAT UN PASTÍS DE MADUIXA BEN DOLÇ.',
            es: 'UNA NUBE PEQUEÑA ESTABA MUY CANSADA DE VOLAR TODO EL DÍA. BAJÓ POCO A POCO HASTA UNA COLINA VERDE Y SE QUEDÓ DORMIDA. CUANDO SE DESPERTÓ, LOS PÁJAROS LE HABÍAN TRAÍDO UN PASTEL DE FRESA MUY DULCE.'
          },
          question: {
            ca: 'De què creus que estava fet el pastís del núvol?',
            es: '¿De qué crees que estaba hecho el pastel de la nube?'
          }
        },
        // Miércoles (~60 palabras)
        {
          dayIndex: 2,
          color: 'mint',
          title: { ca: 'EL TREN DE LES SABATES', es: 'EL TREN DE LOS ZAPATOS' },
          text: {
            ca: 'A CASA DEL PAU, QUAN TOTHOM S\'ANAVA A DORMIR, PASSAVA UNA COSA BEN DIVERTIDA. LES SABATES DEL PASSADÍS S\'AJUNTAVEN EN FILA I JUGAVEN A FER UN TREN. LES DEPORTIVES ANAVEN DAVANT PERQUÈ EREN LES MÉS RÀPIDES. LES BOTES DE PLUJA FEIEN DE VAGÓ DE CÀRREGA. I LES SABATILLES DE CASA TOCAVEN EL XUILET: XU-XUUU!',
            es: 'EN CASA DE PAU, CUANDO TODOS SE IBAN A DORMIR, PASABA UNA COSA MUY DIVERTIDA. LOS ZAPATOS DEL PASILLO SE JUNTABAN EN FILA Y JUGABAN A HACER UN TREN. LAS DEPORTIVAS IBAN DELANTE PORQUE ERAN LAS MÁS RÁPIDAS. LAS BOTAS DE LLUVIA HACÍAN DE VAGÓN DE CARGA. Y LAS ZAPATILLAS DE CASA TOCABAN EL SILBATO: ¡CHU-CHUUU!'
          },
          question: {
            ca: 'Quines sabates de casa teva serien la locomotora del tren?',
            es: '¿Qué zapatos de tu casa serían la locomotora del tren?'
          }
        },
        // Jueves (~78 palabras)
        {
          dayIndex: 3,
          color: 'pink',
          title: { ca: 'LA MOTXILLA VOLADORA', es: 'LA MOCHILA VOLADORA' },
          text: {
            ca: 'EL DIMECRES AL MATÍ, LA CLARA VA POSAR EL SEU BERENAR A LA MOTXILLA I VA SENTIR UN SOROLL ESTRANY: FLIP, FLAP! QUAN VA OBRIR LA CREMALLERA, UNA PAPALLONA D\'ALES D\'OR VA SORTIR VOLANT CAP AL CEL. LA PAPALLONA LI VA XIUXIUEJAR QUE SI COMPARTIA UNA GALETA AMB UN AMIC, LA MOTXILLA PESARIA MOLT MENYS. A L\'HORA DEL PATI, LA CLARA VA PARTIR LA GALETA AMB EN MARC I, DE VERITAT, LA MOTXILLA SEMBLAVA UNA PLOMA!',
            es: 'EL MIÉRCOLES POR LA MAÑANA, CLARA METIÓ SU MERIENDA EN LA MOCHILA Y OYÓ UN RUIDO EXTRAÑO: ¡FLIP, FLAP! AL ABRIR LA CREMALLERA, UNA MARIPOSA DE ALAS DORADAS SALIÓ VOLANDO HACIA EL CIELO. LA MARIPOSA LE SUSURRÓ QUE SI COMPARTÍA UNA GALLETA CON UN AMIGO, LA MOCHILA PESARÍA MUCHO MENOS. A LA HORA DEL PATIO, CLARA PARTIÓ LA GALLETA CON MARC Y, DE VERDAD, ¡LA MOCHILA PARECÍA UNA PLUMA!'
          },
          question: {
            ca: 'Per què creus que a la Clara li semblava que la motxilla pesava menys?',
            es: '¿Por qué crees que a Clara le parecía que la mochila pesaba menos?'
          }
        },
        // Viernes (~102 palabras)
        {
          dayIndex: 4,
          color: 'purple',
          title: { ca: 'EL ROBOT DESPISTAT', es: 'EL ROBOT DESPISTADO' },
          text: {
            ca: 'L\'ONCLE JORDI VA CONSTRUIR UN ROBOT DE LLAUNA I BOTONS DE COLORS. ES DEIA BIP-BOP I SERVIA PER ENDREÇAR L\'HABITACIÓ. PERÒ TENIA UN PETIT PROBLEMA: ERA UNA MICA DESPISTAT! EL PRIMER DIA VA GUARDAR ELS MITJONS DINS DE LA NEVERA I VA POSAR EL FORMATGE AL CALAIX DE LES CAMISETES. QUAN LA MARE VA OBRIR LA NEVERA PER FER EL SOPAR, NO S\'HO PODIA CREURE. AL FINAL, TOTS JUNTS VAM RIURE MOLT I LI VAM POSAR UNES ULLERES BEN GRANS. ARA BIP-BOP ÉS EL ROBOT MÉS ENDREÇAT DEL BARRI, ENCARA QUE DE VEGADES CANTA A LA DUTXA!',
            es: 'EL TÍO JORDI CONSTRUYÓ UN ROBOT DE LATA Y BOTONES DE COLORES. SE LLAMABA BIP-BOP Y SERVÍA PARA ORDENAR LA HABITACIÓN. PERO TENÍA UN PEQUEÑO PROBLEMA: ¡ERA UN POCO DESPISTADO! EL PRIMER DÍA GUARDÓ LOS CALCETINES DENTRO DE LA NEVERA Y PUSO EL QUESO EN EL CAJÓN DE LAS CAMISETAS. CUANDO MAMÁ ABRIÓ LA NEVERA PARA HACER LA CENA, NO SE LO PODÍA CREER. AL FINAL, TODOS JUNTOS NOS REÍMOS MUCHO Y LE PUSIMOS UNAS GAFAS BIEN GRANDES. AHORA BIP-BOP ES EL ROBOT MÁS ORDENADO DEL BARRIO, ¡AUNQUE A VECES CANTA EN LA DUCHA!'
          },
          question: {
            ca: 'Si tinguessis un robot a casa, quina tasca divertida li demanaries?',
            es: 'Si tuvieras un robot en casa, ¿qué tarea divertida le pedirías?'
          }
        },
        // Sábado (~134 palabras)
        {
          dayIndex: 5,
          color: 'peach',
          title: { ca: 'EL BOSC DELS XIUXIUEIGS', es: 'EL BOSQUE DE LOS SUSURROS' },
          text: {
            ca: 'CADA DISSABTE, EN BIEL I LA SEVA ÀVIA VAN A PASSEJAR PEL BOSC DE DARRERE DEL POBLE. PORTEN UNA LUPA, UN QUADERNET I DOS ENTREPANS DE TRUITA. AQUELL DIA, QUAN VAN ARRIBAR AL RIEROL, EN BIEL VA TROBAR UNA PEDRA RODONA AMB UNA FORMA MOLT ESPECIAL: SEMBLAVA EL CAP D\'UNA TORTUGA! L\'ÀVIA LI VA DIR QUE ELS ARBRES DEL BOSC GUARDEN HISTÒRIES MOLT ANTIGUES I QUE SI TANCAVES ELS ULLS EN SILENCI LES PODIES SENTIR.\n\nEN BIEL VA TANCAR ELS ULLS I VA SENTIR EL VENT ENTRE LES FULLES, L\'AIGUA FRESCA CORRENT I UN PICOT CANTANT AL LLUNY. NO VA SENTIR PARAULES, PERÒ SÍ QUE VA SENTIR MOLTA PAU. AL TORNAR A CASA, VA DIBUIXAR LA PEDRA TORTUGA AL SEU QUADERNET PER NO OBLIDAR MAI AQUESTA AVENTURA.',
            es: 'CADA SÁBADO, BIEL Y SU ABUELA VAN A PASEAR POR EL BOSQUE DE DETRÁS DEL PUEBLO. LLEVAN UNA LUPA, UNA LIBRETA Y DOS BOCADILLOS DE TORTILLA. AQUEL DÍA, AL LLEGAR AL ARROYO, BIEL ENCONTRÓ UNA PIEDRA REDONDA CON UNA FORMA MUY ESPECIAL: ¡PARECÍA LA CABEZA DE UNA TORTUGA! LA ABUELA LE DIJO QUE LOS ÁRBOLES DEL BOSQUE GUARDAN HISTORIAS MUY ANTIGUAS Y QUE SI CERRABAS LOS OJOS EN SILENCIO PODÍAS ESCUCHARLAS.\n\nBIEL CERRÓ LOS OJOS Y ESCUCHÓ EL VIENTO ENTRE LAS HOJAS, EL AGUA FRESCA CORRIENDO Y UN PÁJARO CANTANDO A LO LEJOS. NO OYÓ PALABRAS, PERO SÍ SINTIÓ MUCHA PAZ. AL VOLVER A CASA, DIBUJÓ LA PIEDRA TORTUGA EN SU LIBRETA PARA NO OLVIDAR NUNCA ESA AVENTURA.'
          },
          question: {
            ca: 'Quin so t\'agrada més escoltar quan estàs a la natura?',
            es: '¿Qué sonido te gusta más escuchar cuando estás en la naturaleza?'
          }
        },
        // Domingo (~168 palabras)
        {
          dayIndex: 6,
          color: 'yellow',
          title: { ca: 'EL GRAN CONCURS DE VAIXELLS DE PAPER', es: 'EL GRAN CONCURSO DE BARCOS DE PAPEL' },
          text: {
            ca: 'DIUMENGE AL MATÍ, DESPRÉS DE PLOURE TOTA LA NIT, LA PLAÇA DEL BARRI VA QUEDAR PLENA DE BASSALS BRILLANTS. EN LLUÍS, LA LAIA I EN TOMÀS VAN TENIR UNA IDEA GENIAL: ORGANITZAR UN CONCURS DE VAIXELLS DE PAPER! CADA UN VA CORRER A CASA A BUSCAR UN FULL DE COLOR. EN LLUÍS VA FER UN VAIXELL VERD AMB UNA VELA BEN ALTA. LA LAIA EN VA FER UN DE GROC I LI VA DIBUIXAR UN CAPITÀ SOMRIENT. EN TOMÀS VA PLEGAR UN VAIXELL VERMELL MOLT AMPLI PERQUÈ NO ES TOMBÉS.\n\nA LA SENYAL DE SORTIDA, TOTS TRES VAN BUFAR MOLT FORT PER EMPÈNYER ELS SEUS VAIXELLS. EL VAIXELL GROC VA GIRAR COM UNA BALDUFA! EL VERD VA XOCAR AMB UNA FULLA SECA I VAN RIURE MOLT! I EL VERMELL VA ARRIBAR PRIMER A L\'ALTRA BANDA DEL BASSAL.\n\nPERÒ NINGÚ ES VA ENFADAR. VAN DECIDIR QUE TOTS HAVIEN GUANYAT UN PREMI DIFERENT: EL MÉS RÀPID, EL MÉS VALENT I EL MÉS BALLARÍ. I PER CELEBRAR-HO, VAN ANAR A BERENAR XURROS AMB XOCOLATA CALENTA.',
            es: 'EL DOMINGO POR LA MAÑANA, DESPUÉS DE LLOVER TODA LA NOCHE, LA PLAZA DEL BARRIO QUEDÓ LLENA DE CHARCOS BRILLANTES. LUIS, LAIA Y TOMÁS TUVIERON UNA IDEA GENIAL: ¡ORGANIZAR UN CONCURSO DE BARCOS DE PAPEL! CADA UNO CORRIÓ A CASA A BUSCAR UNA HOJA DE COLOR. LUIS HIZO UN BARCO VERDE CON UNA VELA MUY ALTA. LAIA HIZO UNO AMARILLO Y LE DIBUJÓ UN CAPITÁN SONRIENTE. TOMÁS PLEGÓ UN BARCO ROJO MUY ANCHO PARA QUE NO VOLCARA.\n\nA LA SEÑAL DE SALIDA, LOS TRES SOPLARON MUY FUERTE PARA EMPUJAR SUS BARCOS. ¡EL BARCO AMARILLO GIRÓ COMO UNA PEONZA! EL VERDE CHOCÓ CON UNA HOJA SECA Y SE RIERON A CARCAJADAS. Y EL ROJO LLEGÓ PRIMERO AL OTRO LADO DEL CHARCO.\n\nPERO NADIE SE ENFADÓ. DECIDIERON QUE TODOS HABÍAN GANADO UN PREMIO DIFERENTE: EL MÁS RÁPIDO, EL MÁS VALIENTE Y EL MÁS BAILARÍN. Y PARA CELEBRARLO, FUERON A MERENDAR CHURROS CON CHOCOLATE CALIENTE.'
          },
          question: {
            ca: 'Com decoraries tu el teu vaixell de paper i quin nom li posaries?',
            es: '¿Cómo decorarías tú tu barco de papel y qué nombre le pondrías?'
          }
        }
      ]
    },
    {
      id: 'w2',
      name: { ca: 'Setmana 2 · Màgia i humor', es: 'Semana 2 · Magia y humor' },
      stories: [
        {
          dayIndex: 0,
          color: 'blue',
          title: { ca: 'LA FORMIGA FORTA', es: 'LA HORMIGA FUERTE' },
          text: {
            ca: 'UNA FORMIGA PETITA PORTAVA UNA MICA DE PA MOLT GROSSA. TOTS ELS SEUS AMICS LA VAN APLAUDIR. QUAN VA ARRIBAR AL FORMIGUER, VAN FER UNA FESTA.',
            es: 'UNA HORMIGA PEQUEÑA LLEVABA UNA MIGA DE PAN MUY GRANDE. TODOS SUS AMIGOS LA APLAUDIERON. CUANDO LLEGÓ AL HORMIGUERO, HICIERON UNA FIESTA.'
          },
          question: {
            ca: 'Quin aliment creus que agrada més a les formigues?',
            es: '¿Qué alimento crees que les gusta más a las hormigas?'
          }
        },
        {
          dayIndex: 1,
          color: 'teal',
          title: { ca: 'EL DRAC QUE NO TREIA FOC', es: 'EL DRAGÓN QUE NO ESCUPÍA FUEGO' },
          text: {
            ca: 'EN TICO ERA UN DRAC MOLT SIMPÀTIC, PERÒ EN COMPTES DE FOC, TREIA BOMBOLLES DE SABÓ. AL PRINCIPI ES POSAVA TRIST, PERÒ QUAN ELS NENS DEL POBLE VAN COMENÇAR A JUGAR AMB LES BOMBOLLES, VA ENTENDRE QUE ERA EL DRAC MÉS DIVERTIT DEL MÓN.',
            es: 'TICO ERA UN DRAGÓN MUY SIMPÁTICO, PERO EN VEZ DE FUEGO, ESCUPÍA POMPAS DE JABÓN. AL PRINCIPIO SE PONÍA TRISTE, PERO CUANDO LOS NIÑOS DEL PUEBLO EMPEZARON A JUGAR CON LAS POMPAS, ENTENDIÓ QUE ERA EL DRAGÓN MÁS DIVERTIDO DEL MUNDO.'
          },
          question: {
            ca: 'Si fossis un drac, què t\'agradaria treure per la boca?',
            es: 'Si fueras un dragón, ¿qué te gustaría sacar por la boca?'
          }
        },
        {
          dayIndex: 2,
          color: 'mint',
          title: { ca: 'EL LLADRE DE MITJONS', es: 'EL LADRÓN DE CALCETINES' },
          text: {
            ca: 'A CASA SEMPRE DESAPAREIX UN MITJÓ I NINGÚ SAP ON VA. UN DIA, L\'ORENA VA MIRAR DARRERE DE LA RENTADORA I VA DESCOBRIR EL SECRET: UNA FAMÍLIA DE RATOLINETS HAVIA FET UN LLIT BEN TOVET AMB TOTS ELS MITJONS DE RATLLES! L\'ORENA NO S\'HO VA PENSAR I ELS VA DEIXAR UN LLENÇOL PETIT DE COLORS.',
            es: 'EN CASA SIEMPRE DESAPARECE UN CALCETÍN Y NADIE SABE A DÓNDE VA. UN DÍA, ORENA MIRÓ DETRÁS DE LA LAVADORA Y DESCUBRIÓ EL SECRETO: ¡UNA FAMILIA DE RATONCITOS HABÍA HECHO UNA CAMA MUY BLANDA CON TODOS LOS CALCETINES DE RAYAS! ORENA NO LO PENSÓ DOS VECES Y LES DEJÓ UNA SÁBANA PEQUEÑA DE COLORES.'
          },
          question: {
            ca: 'On creus que s\'amaguen els mitjons que es perden a casa teva?',
            es: '¿Dónde crees que se esconden los calcetines que se pierden en tu casa?'
          }
        },
        {
          dayIndex: 3,
          color: 'pink',
          title: { ca: 'LA CLAU DAURADA', es: 'LA LLAVE DORADA' },
          text: {
            ca: 'MENTRE REGAVA ELS TESTOS DEL BALCÓ, L\'HUGO VA VEURE BRILLAR UNA COSETA SOTA LA TERRA. VA AGAFAR LA PALA PETITA I VA TREURE UNA CLAU DAURADA MOLT BONICA. ERA TAN PETITA QUE NO SERVIA PER A CAP PORTA DE CASA. PERÒ LLAVORS ES VA RECORDAR DE LA CAIXETA DE FUSTA DE L\'ARMARI. LA VA OBRIR I DINS HI HAVIA UNA CARTA DE QUAN EL SEU PARE TENIA SIS ANYS!',
            es: 'MIENTRAS REGABA LAS MACETAS DEL BALCÓN, HUGO VIO BRILLAR UNA COSITA BAJO LA TIERRA. COGIÓ LA PALA PEQUEÑA Y SACÓ UNA LLAVE DORADA MUY BONITA. ERA TAN PEQUEÑA QUE NO SERVÍA PARA NINGUNA PUERTA DE CASA. PERO ENTONCES SE ACORDÓ DE LA CAJITA DE MADERA DEL ARMARIO. LA ABRIÓ Y ¡DENTRO HABÍA UNA CARTA DE CUANDO SU PAPÁ TENÍA SEIS AÑOS!'
          },
          question: {
            ca: 'Què guardaries tu dins d\'una caixa secreta per trobar-ho de gran?',
            es: '¿Qué guardarías tú dentro de una caja secreta para encontrarlo de mayor?'
          }
        },
        {
          dayIndex: 4,
          color: 'purple',
          title: { ca: 'LES ESTRELLES EN PIJAMA', es: 'LAS ESTRELLAS EN PIJAMA' },
          text: {
            ca: 'TOTS PENSEM QUE LES ESTRELLES SEMPRE PORTEN VESTITS DE LLUM, PERÒ NO ÉS VERITAT! QUAN EL SOL SE\'N VA A DORMIR, LES ESTRELLES MÉS PETITES ES POSEN EL PIJAMA DE NÚVOLS I ES FAN UNA TASSA DE LLET CALENTA. MENTRE LA LLUNA EXPLICA UN CONTE DE PIRATES, UNA ESTRELLA DORMILONA SEMPRE BADALLA I CAU FENT UNA RATLLA BRILLANT PEL CEL. ELS HUMANS EN DIUEN ESTRELLA FUGAÇ I DEMANEN UN DESIG. PERÒ EN REALITAT, NOMÉS ÉS UNA ESTRELLA QUE HA FET UN PETIT SALT PER ARRIBAR AL SEU LLIT!',
            es: 'TODOS PENSAMOS QUE LAS ESTRELLAS SIEMPRE LLEVAN VESTIDOS DE LUZ, ¡PERO NO ES VERDAD! CUANDO EL SOL SE VA A DORMIR, LAS ESTRELLAS MÁS PEQUEÑAS SE PONEN EL PIJAMA DE NUBES Y SE HACEN UNA TAZA DE LECHE CALIENTE. MIENTRAS LA LUNA CUENTA UN CUENTO DE PIRATAS, UNA ESTRELLA DORMILONA SIEMPRE BOSTEZA Y CAE HACIENDO UNA RAYA BRILLANTE POR EL CIELO. LOS HUMANOS LA LLAMAN ESTRELLA FUGAZ Y PIDEN UN DESEO. PERO EN REALIDAD, ¡SOLO ES UNA ESTRELLA QUE HA DADO UN PEQUEÑO SALTO PARA LLEGAR A SU CAMA!'
          },
          question: {
            ca: 'Quin desig demanaries si veiessis una estrella fugaç aquesta nit?',
            es: '¿Qué deseo pedirías si vieras una estrella fugaz esta noche?'
          }
        },
        {
          dayIndex: 5,
          color: 'peach',
          title: { ca: 'EL MERCAT DELS SOMRIURES', es: 'EL MERCADO DE LAS SONRISAS' },
          text: {
            ca: 'HI HAVIA UNA VEGADA UN POBLE ON, CADA DISSABTE, S\'OBRIA UN MERCAT MOLT ESTRANY. NO S\'HI VENIEN TOMÀQUETS NI SABATES, SINO SOMRIURES! N\'HI HAVIA DE TOTS TIPUS: SOMRIURES DE PESSIGOLLES, SOMRIURES DE BENVINGUDA, SOMRIURES DE SORPRESA I FINS I TOT RIALLES BEN FORTES PER QUAN ESTÀS ENFADAT.\n\nLA NOA HI VA ANAR PERQUÈ EL SEU GERMÀ ESTAVA TRIST PERQUÈ HAVIA PERDUT LA SEVA BALDUFA. EL VENEDOR, UN SENYOR AMB BIGOTI BLANC, LI VA DIR QUE ELS SOMRIURES NO ES PAGUEN AMB MONEDES. ES PAGUEN AMB UNA ABRAÇADA! LA NOA LI VA FER UNA ABRAÇADA ENORME I ES VA EMPORTAR UN SOMRIURE DE BUTXACA. QUAN LI VA DONAR AL SEU GERMÀ, TOTS DOS VAN COMENÇAR A RIURE I JUNTS VAN TROBAR LA BALDUFA SOTA EL LLIT.',
            es: 'HABÍA UNA VEZ UN PUEBLO DONDE, CADA SÁBADO, SE ABRÍA UN MERCADO MUY RARO. NO SE VENDÍAN TOMATES NI ZAPATOS, ¡SINO SONRISAS! HABÍA DE TODOS LOS TIPOS: SONRISAS DE COSQUILLAS, SONRISAS DE BIENVENIDA, SONRISAS DE SORPRESA E INCLUSO CARCAJADAS MUY FUERTES PARA CUANDO ESTÁS ENFADADO.\n\nNOA FUE PORQUE SU HERMANO ESTABA TRISTE TRAS PERDER SU PEONZA. EL VENDEDOR, UN SEÑOR CON BIGOTE BLANCO, LE DIJO QUE LAS SONRISAS NO SE PAGAN CON MONEDAS. ¡SE PAGAN CON UN ABRAZO! NOA LE DIO UN ABRAZO ENORME Y SE LLEVÓ UNA SONRISA DE BOLSILLO. CUANDO SE LA DIO A SU HERMANO, LOS DOS EMPEZARON A REÍR Y JUNTOS ENCONTRARON LA PEONZA DEBAJO DE LA CAMA.'
          },
          question: {
            ca: 'Què fas tu per treure-li un somriure a algú que està trist?',
            es: '¿Qué haces tú para sacarle una sonrisa a alguien que está triste?'
          }
        },
        {
          dayIndex: 6,
          color: 'yellow',
          title: { ca: 'LA GRAN CURSA DELS CARAGOLS', es: 'LA GRAN CARRERA DE LOS CARACOLES' },
          text: {
            ca: 'AL JARDÍ DEL COL·LEGI, ELS CARAGOLS VAN DECIDIR ORGANITZAR UNA GRAN CURSA. HI HAVIA TRES COMPETIDORS: EN RAIG, EN LENTÍ I LA FULLA. TOTHOM PENSAVA QUE EN RAIG GUANYARIA PERQUÈ TENIA UNA CLOSCA MOLT LLUENTA I SEMPRE CORRIA DE PRESSA. QUAN LA FORMIGA ÀRBITRE VA CRIDAR «PREPARATS, LLESTOS, JA!», ELS CARAGOLS VAN SORTIR A POC A POC.\n\nA LA MEITAT DEL CAMÍ, EN RAIG VA VEURE UNES FULLES D\'ENCIAM FRESQUES I ES VA ATURAR A FER UN TAST. MENTRESTANT, EN LENTÍ ES VA TROBAR UNA MARIQUETA AMB UNA PATA CANSADA I LA VA DEIXAR PUJAR A LA SEVA CLOSCA PER AJUDAR-LA. I LA FULLA? DONCS ANAVA PAS A PAS, SENSE PARAR I MOLT CONTENTA!\n\nAL FINAL, LA FULLA VA CREUAR LA META PRIMERA, EN LENTÍ VA ARRIBAR SEGON AMB LA MARIQUETA APLAUDINT I EN RAIG VA ARRIBAR TERCER AMB LA PANXA PLENA. PERÒ TOTS VAN REBRE UNA MEDALLA D\'ENCIAM, PERQUÈ L\'IMPORTANT NO ÉS NOMÉS CÓRRER, SINÓ GAUDIR DE LA CARRERA I AJUDAR ELS AMICS!',
            es: 'EN EL JARDÍN DEL COLEGIO, LOS CARACOLES DECIDIERON ORGANIZAR UNA GRAN CARRERA. HABÍA TRES COMPETIDORES: RAYO, LENTITO Y HOJITA. TODOS PENSABAN QUE RAYO GANARÍA PORQUE TENÍA UN CAPARAZÓN MUY BRILLANTE Y SIEMPRE CORRÍA DEPRISA. CUANDO LA HORMIGA ÁRBITRO GRITÓ «¡PREPARADOS, LISTOS, YA!», LOS CARACOLES SALIERON POCO A POCO.\n\nA MITAD DE CAMINO, RAYO VIO UNAS HOJAS DE LECHUGA FRESCAS Y SE PARÓ A PROBARLAS. MIENTRAS TANTO, LENTITO SE ENCONTRÓ A UNA MARIQUITA CON UNA PATA CANSADA Y LA DEJÓ SUBIR A SU CAPARAZÓN PARA AYUDARLA. ¿Y HOJITA? PUES IBA PASO A PASO, ¡SIN PARAR Y MUY CONTENTA!\n\nAL FINAL, HOJITA CRUZÓ LA META PRIMERA, LENTITO LLEGÓ SEGUNDO CON LA MARIQUITA APLAUDIENDO Y RAYO LLEGÓ TERCERO CON LA BARRIGA LLENA. PERO TODOS RECIBIERON UNA MEDALLA DE LECHUGA, PORQUE LO IMPORTANTE NO ES SOLO CORRER, ¡SINO DISFRUTAR DE LA CARRERA Y AYUDAR A LOS AMIGOS!'
          },
          question: {
            ca: 'Quin dels tres caragols t\'ha agradat més i per què?',
            es: '¿Cuál de los tres caracoles te ha gustado más y por qué?'
          }
        }
      ]
    }
  ]
};
