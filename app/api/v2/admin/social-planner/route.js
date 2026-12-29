import { NextResponse } from 'next/server';

export const maxDuration = 60;

// ============================================================================
// BANCO INTELIGENTE ROOSTER (100% Gratis, curado para Escuela de Arte Rooster)
// ============================================================================
const SMART_POST_POOL = [
    // --- FRASES & MENTALIDAD ARTÍSTICA (Alto alcance / Compartibles) ---
    {
        category: 'FRASE ARTÍSTICA',
        format: 'story_or_feed',
        recommendedFormat: 'feed',
        theme: 'classic',
        title: 'Mentalidad de Dibujante',
        slides: [
            {
                headline: 'DIBUJAR NO ES\n*COPIAR* LO QUE\nVES, ES TRADUCIR\nLO QUE *SENTÍS*',
                subtext: '',
                showLogo: true
            }
        ],
        caption: 'Muchos frenan antes de empezar porque sienten que "no les sale igual a la foto". 🎨\n\nEl arte no se trata de ser una fotocopiadora, sino de aprender a observar y encontrar tu propio trazo. La técnica se aprende paso a paso.\n\n¿Qué es lo que más te cuesta hoy al momento de dibujar? Te leemos abajo 👇',
        hashtags: '#RoosterEspacioDeArte #EscuelaDeDibujo #AprenderADibujar #Arte #Ilustracion #DibujoTradicional #DibujoDigital'
    },
    {
        category: 'FRASE ARTÍSTICA',
        format: 'feed',
        recommendedFormat: 'feed',
        theme: 'classic',
        title: 'Tu Propio Trazo',
        slides: [
            {
                headline: 'LA VIDA *NO*\nES COMO TE LA\n*PINTAN*\nSINO COMO\n*VOS* LA\nDIBUJES!',
                subtext: '',
                showLogo: true
            }
        ],
        caption: 'Nunca es tarde para agarrar un lápiz, empezar de cero o retomar eso que tanto te gustaba hacer. ✏️✨\n\nEn Rooster acompañamos tu proceso desde las bases hasta que puedas crear sin límites.\n\nGuardá este post si hoy necesitás ese empujón para sentarte a crear.',
        hashtags: '#RoosterArte #Creatividad #Dibujantes #ArteArgentina #TalleresDeArte #InspiracionArtistica'
    },
    {
        category: 'FRASE ARTÍSTICA',
        format: 'feed',
        recommendedFormat: 'feed',
        theme: 'classic',
        title: 'Constancia vs Talento',
        slides: [
            {
                headline: 'EL *TALENTO*\nES UN MITO.\nEL SECRETO ES\n*DIBUJAR* AUNQUE\nHOY NO SALGA.',
                subtext: '15 minutos por día vencen a la inspiración.',
                showLogo: true
            }
        ],
        caption: 'Nadie nace sabiendo hacer anatomía, manos o perspectiva. Todo artista que admirás llenó decenas de cuadernos con bocetos torcidos antes de lograr su estilo. 💪✏️\n\nCompartilo con ese amigo/a que dice "yo no nací para dibujar".',
        hashtags: '#AprenderADibujar #PracticaDiaria #Sketchbook #Bocetos #RoosterEspacioDeArte #TipsDeDibujo'
    },

    // --- CARRUSELES DE VALOR (Tips de Dibujo, Manga, Guion, Anatomía) ---
    {
        category: 'TIP DE DIBUJO',
        format: 'carousel',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: '3 Errores al empezar un dibujo',
        slides: [
            {
                badge: 'GUÍA RÁPIDA',
                headline: '*3 ERRORES*\nQUE FRENAN TUS\n*DIBUJOS*\n(Y CÓMO EVITARLOS)',
                subtext: 'Deslizá para mejorar tu proceso hoy mismo →',
                showLogo: true
            },
            {
                badge: 'ERROR #1',
                headline: 'EMPEZAR POR LOS\n*DETALLES* ANTES\nQUE LA *ESTRUCTURA*',
                subtext: 'Si dibujás el ojo perfecto primero, después la cara queda desproporcionada. Empezá siempre con formas simples.',
                showLogo: false
            },
            {
                badge: 'ERROR #2',
                headline: 'APRETAR MUCHO\nEL *LÁPIZ* DESDE\nEL *PRIMER TRAZO*',
                subtext: 'Bocetá suave (con lápiz HB o 2H). Dejá los trazos oscuros (2B, 4B o tinta) recién para definir al final.',
                showLogo: false
            },
            {
                badge: 'ERROR #3',
                headline: 'NO USAR\n*REFERENCIAS*\nPOR CREER QUE ES\n*HACER TRAMPA*',
                subtext: 'Hasta los profesionales usan referencias de poses y luz. ¡En nuestra web tenés herramientas 3D gratuitas para practicar!',
                showLogo: false
            },
            {
                isOutro: true,
                headline: '¿TE SIRVIÓ ESTE TIP?',
                subtext: 'Si te gustó la publicación danos una mano compartiendo, dándole me gusta, comentando o guardando este posteo!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: '¿Cuántos de estos 3 errores te pasó cometer al dibujar? 😅✏️\n\nCorregir la forma en la que empezás un boceto cambia el 80% del resultado final. Además, recordá que en nuestra web tenés herramientas gratuitas de poses y cabeza 3D con luz direccional para usar de referencia.\n\n💾 Guardá este carrusel para tenerlo a mano antes de tu próxima práctica.',
        hashtags: '#TipsDeDibujo #TutorialDibujo #Boceto #AnatomiaArtistica #AprenderADibujar #RoosterEspacioDeArte'
    },
    {
        category: 'MANGA & CÓMIC',
        format: 'carousel',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Claves para diseñar personajes',
        slides: [
            {
                badge: 'DISEÑO DE PERSONAJES',
                headline: 'CÓMO HACER QUE\nTU *PERSONAJE*\nSEA *INOLVIDABLE*',
                subtext: '3 secretos de Manga y Cómic →',
                showLogo: true
            },
            {
                badge: 'CLAVE #1',
                headline: 'LA REGLA DE LA\n*SILUETA*\nRECONOCIBLE',
                subtext: 'Si pintás a tu personaje todo de negro, ¿se sigue reconociendo quién es por su postura, pelo o accesorios?',
                showLogo: false
            },
            {
                badge: 'CLAVE #2',
                headline: 'CONTRASTE DE\n*FORMAS*:\nCIRCULO, CUADRADO\nY *TRIÁNGULO*',
                subtext: 'Formas curvas transmiten amabilidad; cuadradas fuerza y estabilidad; triangulares velocidad o peligro.',
                showLogo: false
            },
            {
                badge: 'CLAVE #3',
                headline: 'EXPRESIONES QUE\nCUENTEN UNA\n*HISTORIA*',
                subtext: 'Practicá al mismo personaje enojado, cansado, sorprendido y riendo. Ahí aparece su verdadera personalidad.',
                showLogo: false
            },
            {
                isOutro: true,
                headline: 'GUARDALO PARA TUS DISEÑOS',
                subtext: 'Si te gustó la publicación danos una mano compartiendo, dándole me gusta, comentando o guardando este posteo!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Un gran personaje no es el que tiene más detalles, sino el que transmite personalidad desde el primer vistazo. 🔥📖\n\nEn nuestros talleres de Dibujo, Manga y Guion trabajamos desde la idea hasta la página terminada.\n\n¿Tenés algún personaje propio creado por vos? Contanos cómo es en comentarios 👇',
        hashtags: '#TallerDeManga #DiseñoDePersonajes #Comic #Historieta #DibujoManga #RoosterArte'
    },
    {
        category: 'LUZ Y SOMBRA',
        format: 'carousel',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Dominá el volumen y la sombra',
        slides: [
            {
                badge: 'TÉCNICA & VOLUMEN',
                headline: '¿TUS DIBUJOS SE\nVEN *PLANOS*?\nENTENDÉ LA *LUZ*',
                subtext: 'Guía práctica en 3 pasos →',
                showLogo: true
            },
            {
                badge: 'PASO 1',
                headline: 'ELEGÍ UNA SOLA\n*DIRECCIÓN DE LUZ*\nCLARA',
                subtext: 'Antes de sombrear, dibujá una flechita indicando de dónde viene el foco principal. Todo responde a esa dirección.',
                showLogo: false
            },
            {
                badge: 'PASO 2',
                headline: 'SEPARÁ *LUZ*\nY *SOMBRA* EN DOS\nBLOQUES SIMPLES',
                subtext: 'No difumines todo de entrada. Marcá primero la frontera clara entre la zona iluminada y la zona en sombra.',
                showLogo: false
            },
            {
                badge: 'BONUS WEB',
                headline: 'PRACTICÁ CON\nNUESTRA *CABEZA 3D*\nEN LA *WEB*',
                subtext: 'Entrá a la pestaña Herramientas de Rooster y mové la luz en tiempo real para estudiar los planos del rostro.',
                showLogo: false
            },
            {
                isOutro: true,
                headline: 'COMPARTILO CON OTRO ARTISTA',
                subtext: 'Si te gustó la publicación danos una mano compartiendo, dándole me gusta, comentando o guardando este posteo!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'El secreto para que un dibujo "salga de la hoja" no es sombrear más oscuro, sino ubicar bien los planos de luz. 💡✏️\n\n¿Sabías que en la web de Rooster tenés un visor interactivo de Cabeza Asaro 3D donde podés rotar la luz como quieras para practicar en casa?\n\nGuardá este post para tu próxima sesión de estudio.',
        hashtags: '#LuzYSombra #CabezaAsaro #Retrato #DibujoAcademico #HerramientasDeDibujo #RoosterEspacioDeArte'
    },

    // --- CERÁMICA & OTROS TALLERES (Protagonismo multidisciplinario) ---
    {
        category: 'TALLER DE CERÁMICA',
        format: 'feed',
        recommendedFormat: 'feed',
        theme: 'ceramic',
        title: 'La Magia de la Cerámica',
        slides: [
            {
                headline: 'DE UN PEDAZO DE *BARRO*\nA ALGO *ÚNICO* QUE\nPODÉS *USAR* TODOS LOS\nDÍAS.\n\nESA ES LA *MAGIA* DE LA\n*CERÁMICA.*',
                subtext: '',
                showLogo: true
            }
        ],
        caption: 'Desconectar de las pantallas, trabajar con las manos y llevarte a casa una pieza creada 100% por vos. 🏺✨\n\nEn el Taller de Cerámica de Rooster no necesitás experiencia previa: aprendés modelado, texturas y esmaltado a tu propio ritmo.\n\nEscribinos por mensaje o mirá los horarios disponibles en nuestra web.',
        hashtags: '#TallerDeCeramica #CeramicaArtesanal #ArteConLasManos #Modelado #Ceramica #RoosterEspacioDeArte'
    },
    {
        category: 'ANIMACIÓN & GUION',
        format: 'carousel',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Contá tus propias historias',
        slides: [
            {
                badge: 'NARRATIVA VISUAL',
                headline: 'TENER UNA *IDEA*\nES EL INICIO.\nCONTARLA ES UN\n*ARTE.*',
                subtext: 'Guion de Historietas & Animación 2D →',
                showLogo: true
            },
            {
                badge: 'GUION',
                headline: 'TODA GRAN OBRA\nEMPIEZA CON UN\n*BUEN GUION*',
                subtext: 'Construcción de mundos, diálogos con fuerza y ritmo de viñetas para que el lector no pueda soltar la página.',
                showLogo: false
            },
            {
                badge: 'ANIMACIÓN 2D',
                headline: 'DALE *VIDA* Y\n*MOVIMIENTO* A\nTUS DIBUJOS',
                subtext: 'Aprendé los principios de la animación cuadro a cuadro para transformar tus personajes en escenas vivas.',
                showLogo: false
            },
            {
                isOutro: true,
                headline: 'SUMATE A LOS TALLERES',
                subtext: 'Consultanos horarios y cupos disponibles por mensaje directo o en nuestra web!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Si tenés historias, personajes o mundos dando vueltas en la cabeza hace tiempo, este es el lugar para bajarlos a tierra. 🎬📖\n\nConsultá por nuestros talleres de Guion de Historietas y Animación 2D en Rooster Espacio de Arte.\n\n¿Qué historia te gustaría contar si pudieras animarla o hacerla cómic?',
        hashtags: '#Animacion2D #GuionDeHistorietas #Storytelling #ComicArgentino #TalleresCreativos #RoosterArte'
    },

    // --- DIFERENCIAL TECNOLÓGICO: ROOSTERDRAW & HERRAMIENTAS WEB ---
    {
        category: 'ROOSTERDRAW APP',
        format: 'carousel',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Nuestra propia App de Dibujo',
        slides: [
            {
                badge: 'TECNOLOGÍA + ARTE',
                headline: 'UNA ESCUELA DE\nARTE CON SU\n*PROPIA APP*\nDE *DIBUJO*',
                subtext: 'Conocé RoosterDraw →',
                showLogo: true
            },
            {
                badge: 'ROOSTERDRAW',
                headline: 'PENSADA POR\n*ARTISTAS* PARA\nPRACTICAR SIN\n*VUELTAS*',
                subtext: 'Capas, pinceles de entintado, estabilizador de trazo y flujo liviano para bocetar y entintar en tu compu.',
                showLogo: false
            },
            {
                badge: 'HERRAMIENTAS WEB',
                headline: 'Y ADEMÁS:\n*LABORATORIO*\nGRATUITO EN\nNUESTRA *WEB*',
                subtext: 'Referencias anatómicas en distintos ángulos, visor 3D con iluminación y extractor de paletas de color.',
                showLogo: false
            },
            {
                isOutro: true,
                headline: 'DESCUBRILO EN ROOSTERDRAW.COM',
                subtext: 'Entrá al link de nuestra bio para probar las herramientas y conocer RoosterDraw!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'En Rooster creemos que la tradición del papel y las herramientas digitales se potencian mutuamente. 🚀🎨\n\nSomos una de las pocas escuelas de arte que desarrolla su propio software de dibujo (RoosterDraw) y herramientas interactivas en su web para que practiques todos los días.\n\nPasate por nuestra web y conocé todo lo que tenemos preparado.',
        hashtags: '#RoosterDraw #DibujoDigital #SoftwareDeDibujo #EscuelaDeArte #ArteDigital #Ilustradores'
    },

    // --- CULTURA / MAESTROS DEL ARTE & HISTORIETA ---
    {
        category: 'CULTURA & MAESTROS',
        format: 'carousel',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Grandes Maestros del Trazo',
        slides: [
            {
                badge: 'INSPIRACIÓN',
                headline: '¿POR QUÉ ESTUDIAR\nA LOS *GRANDES*\n*MAESTROS* DE LA\nHISTORIETA?',
                subtext: 'Aprender a mirar para enriquecer tu estilo →',
                showLogo: true
            },
            {
                badge: 'EL CONTRASTE',
                headline: 'EL PODER DEL\n*BLANCO Y NEGRO*\nEN LA TINTA',
                subtext: 'Autores como Alberto Breccia u Oesterheld/Solano López demostraron que una mancha de sombra cuenta tanto como mil líneas.',
                showLogo: false
            },
            {
                badge: 'EJERCICIO',
                headline: 'COPIÁ *UNA VIÑETA*\nQUE ADMIRES PARA\nENTENDER *CÓMO*\nFUE PENSADA',
                subtext: 'No para imitar, sino para descubrir dónde puso la cámara, cómo resolvió las manos y dónde dejó respirar el blanco.',
                showLogo: false
            },
            {
                isOutro: true,
                headline: '¿QUÉ ARTISTA TE INSPIRA?',
                subtext: 'Dejanos en comentarios qué dibujante, mangaka o artista te marcó!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Estudiar a los grandes referentes del cómic, el manga y la ilustración abre puertas nuevas en tu propio dibujo. 🖋️📚\n\nContanos en los comentarios: ¿qué dibujante, mangaka o artista te voló la cabeza la primera vez que viste su obra? 👇',
        hashtags: '#HistorietaArgentina #Entintado #BlancoYNegro #ArteGrafico #CulturaComic #RoosterEspacioDeArte'
    },

    // --- CONVOCATORIA / VENTA DIRECTA DE TALLERES ---
    {
        category: 'INSCRIPCIONES ABIERTAS',
        format: 'feed',
        recommendedFormat: 'feed',
        theme: 'classic',
        title: 'Sumate a los Talleres de Rooster',
        slides: [
            {
                badge: 'INSCRIPCIONES ABIERTAS',
                headline: 'ANIMATE A\n*EMPEZAR* ESO QUE\nSIEMPRE QUISISTE\n*CREAR*',
                subtext: 'Dibujo • Manga • Cerámica • Animación 2D • Guion • Idiomas',
                showLogo: true
            }
        ],
        caption: 'No hace falta tener "experiencia previa", solo ganas de aprender, disfrutar el proceso y compartir un espacio creativo increíble. 🎨✨\n\n📍 Talleres para distintas edades y niveles:\n• Dibujo (Presencial y Virtual)\n• Manga y Cómic\n• Cerámica\n• Animación 2D y Guion\n• Inglés e Italiano\n\nMandanos un mensaje o visitá nuestra web para ver horarios y reservar tu lugar.',
        hashtags: '#TalleresDeArte #ClasesDeDibujo #TallerDeCeramica #TallerDeManga #InscripcionesAbiertas #RoosterEspacioDeArte'
    }
];

const DAILY_STORIES_POOL = [
    // Día 1 - Lunes
    [
        { type: 'Encuesta', text: 'Arranca la semana creativa: ¿Con qué elegís empezar hoy? [ ✏️ Lápiz y papel | 💻 Digital / Tableta ]', slideHeadline: 'ARRANCA LA SEMANA\n¿TEAM *PAPEL*\nO TEAM *DIGITAL*?' },
        { type: 'Tip Express', text: 'Mini recordatorio: Antes de dibujar detalles, calentá la mano 3 minutos haciendo círculos y líneas sueltas.', slideHeadline: 'TIP DE *3 MINUTOS*:\nCALENTÁ LA MANO\nCON TRAZOS SUELTOS\nANTES DE *BOCETAR*' },
        { type: 'Detrás de escena', text: 'Mostrá una foto rápida de la mesa de trabajo o materiales listos para las clases de hoy.', slideHeadline: 'MESA LISTA PARA\nARRANCAR LAS\n*CLASES DE HOY*' }
    ],
    // Día 2 - Martes
    [
        { type: 'Caja de Preguntas', text: 'Sticker de Preguntas: "¿Qué es lo que más te cuesta dibujar? (manos, rostros, perspectiva, ropa...)"', slideHeadline: '¿QUÉ ES LO QUE\nMÁS TE *CUESTA*\n*DIBUJAR* HOY?' },
        { type: 'Herramienta Web', text: 'Compartí link a /herramientas mostrando la Cabeza 3D con luz direccional para que practiquen gratis.', slideHeadline: '¿PROBÁSTE NUESTRA\n*CABEZA 3D* CON LUZ\nEN LA *WEB*?' },
        { type: 'Obra de Alumno', text: 'Subí una foto de un trabajo o proceso de algún alumno en clase (etiquetando o felicitando el avance).', slideHeadline: 'PROCESOS EN\n*CLASE* QUE NOS\nENCANTAN' },
        { type: 'Encuesta', text: '¿Alguna vez probaste modelar en cerámica? [ 🏺 Sí, me encanta | 🤩 Todavía lo tengo pendiente ]', slideHeadline: '¿YA PROBASTE\nCREAR CON TUS\nMANOS EN *CERÁMICA*?' }
    ],
    // Día 3 - Miércoles
    [
        { type: 'Compartir Post', text: 'Compartí en historias el carrusel/post del feed con un sticker tapando un tip: "El #2 nos pasa a todos 😅".', slideHeadline: 'NUEVO *POST* EN\nEL FEED\nPASÁ A *VERLO*!' },
        { type: 'Quiz / Trivia', text: 'Trivia rápida: ¿Qué lápiz es más blando y oscuro? [ A) 2H | B) HB | C) 6B ✅ ]', slideHeadline: 'DESAFÍO RÁPIDO:\n¿QUÉ LÁPIZ ES\nMÁS *OSCURO*?\n*2H • HB • 6B*' },
        { type: 'Frase Corta', text: 'Placa motivacional de mitad de semana con diseño azul y amarillo Rooster.', slideHeadline: 'UN *BOCETO* IMPERFECTO\nVALE MÁS QUE UNA\nHOJA EN *BLANCO*' }
    ],
    // Día 4 - Jueves
    [
        { type: 'RoosterDraw', text: 'Contá en 1 historia que Rooster tiene su propia app de dibujo y dejá el link a roosterdraw.com.', slideHeadline: 'CONOCÉ\n*ROOSTERDRAW*\nNUESTRA APP DE\n*DIBUJO*' },
        { type: 'Taller en Acción', text: 'Video corto de 5-10 seg del ambiente del taller (trazo en papel, torno/barro o entintado) con música tranquila.', slideHeadline: 'TARDES DE *ARTE*\nEN *ROOSTER*' },
        { type: 'Votación', text: 'Slider de reacción (🔥): "¿Del 1 al 100 qué tantas ganas tenés de aprender Manga o Animación este año?"', slideHeadline: '¿GANAS DE SUMARTE\nA *MANGA* O\n*ANIMACIÓN 2D*?' }
    ],
    // Día 5 - Viernes
    [
        { type: 'Cerámica / Multitaller', text: 'Destacá otro taller de la escuela (Cerámica, Guion o Idiomas) mostrando variedad.', slideHeadline: 'MUCHO MÁS QUE\n*DIBUJO*:\nCERÁMICA, GUION,\nMANGA E *IDIOMAS*' },
        { type: 'Desafío de Viernes', text: 'Reto de 10 minutos para el finde: "Dibujá el objeto que tengas a tu izquierda sin levantar el lápiz".', slideHeadline: '*RETO* DE 5 MIN:\nDIBUJÁ LO QUE TENGAS\nEN TU MESA *AHORA*' },
        { type: 'Cupos / Consulta', text: 'Recordatorio amigable: "Si querés consultar horarios de nuestros talleres, respondé esta historia con la palabra TALLER".', slideHeadline: 'RESPONDÉ *TALLER*\nY TE PASAMOS\nTODOS LOS *HORARIOS*' }
    ],
    // Día 6 - Sábado
    [
        { type: 'Inspiración de Finde', text: 'Recomendá un cómic, manga, película animada o artista para mirar el fin de semana.', slideHeadline: '*RECOMENDADO*\nPARA INSPIRARTE\nESTE *FINDE*' },
        { type: 'Encuesta Finde', text: 'Sábado ideal: [ 🎨 Quedarse dibujando/creando con mate | 🎬 Maratón de series/anime ]', slideHeadline: 'SÁBADO IDEAL:\n¿*MATE Y DIBUJO*\nO *MARATÓN*?' },
        { type: 'Galería Web', text: 'Invitá a chusmear la Galería de obras de alumnos en la web de Rooster.', slideHeadline: 'MIRÁ LAS OBRAS DE\nNUESTROS *ALUMNOS*\nEN LA *WEB*' }
    ],
    // Día 7 - Domingo
    [
        { type: 'Frase de Domingo', text: 'Historia relajada preparando la semana con frase corta de creatividad.', slideHeadline: 'DOMINGO PARA\nRECARGAR *IDEAS*\nY *CREATIVIDAD*' },
        { type: 'Caja Temática', text: '"¿Sobre qué tema te gustaría que armemos tips esta semana?" (te da ideas gratis de tus propios seguidores).', slideHeadline: '¿QUÉ *TIP DE ARTE*\nQUERÉS VER ESTA\n*SEMANA*?' }
    ]
];

const DAYS_NAMES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

function buildSmartBankWeek(focusText = '', seedOffset = 0) {
    const focus = (focusText || '').toLowerCase();
    // Sort/prioritize pool slightly if user typed a focus keyword, plus rotate by seedOffset
    const pool = [...SMART_POST_POOL];
    const rotated = pool.map((item, idx) => {
        let score = ((idx + seedOffset) * 7) % pool.length;
        if (focus) {
            const haystack = `${item.category} ${item.title} ${item.caption}`.toLowerCase();
            if (focus.includes('ceram') && haystack.includes('cerám')) score -= 20;
            if (focus.includes('manga') && haystack.includes('manga')) score -= 20;
            if (focus.includes('app') || focus.includes('roosterdraw')) {
                if (haystack.includes('roosterdraw')) score -= 20;
            }
            if (focus.includes('inscrip') || focus.includes('cupo') || focus.includes('venta')) {
                if (haystack.includes('inscripciones')) score -= 20;
            }
        }
        return { item, score };
    }).sort((a, b) => a.score - b.score).map(x => x.item);

    // Build 7 days balanced schedule:
    // Mon, Wed, Fri, Sun -> Main Feed/Carousel posts + stories
    // Tue, Thu, Sat -> Lighter Feed Quote/Tip or Story-focus day + stories (still giving a ready post option every day!)
    const days = DAYS_NAMES.map((dayName, idx) => {
        const post = rotated[idx % rotated.length];
        const stories = DAILY_STORIES_POOL[(idx + seedOffset) % DAILY_STORIES_POOL.length];
        const roleLabel = [
            'Atracción / Frase Compartible',
            'Educativo / Valor Práctico',
            'Protagonismo Multitaller',
            'Diferencial Tecnológico (App + Web)',
            'Comunidad & Inspiración',
            'Muestra / Cultura Visual',
            'Convocatoria Directa a Talleres'
        ][idx];

        return {
            day: dayName,
            strategyRole: roleLabel,
            post: {
                category: post.category,
                title: post.title,
                recommendedFormat: post.recommendedFormat || 'feed',
                theme: post.theme || 'classic',
                slides: post.slides,
                caption: post.caption,
                hashtags: post.hashtags
            },
            stories
        };
    });

    return {
        source: 'smart_bank',
        weekSummary: focusText
            ? `Planificación semanal equilibrada con foco especial en: "${focusText}". Combina contenido guardable de valor, historias interactivas diarias y difusión orgánica de talleres.`
            : 'Planificación semanal equilibrada (80% contenido de valor/atracción para el algoritmo + 20% difusión de talleres y ecosistema RoosterDraw).',
        days
    };
}

async function resolveAvailableGeminiModels(apiKey) {
    const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(listUrl, { method: 'GET' });
    const data = await res.json();

    if (!res.ok) {
        const errMsg = data?.error?.message || `No se pudo validar la API Key (HTTP ${res.status})`;
        throw new Error(errMsg);
    }

    const rawModels = Array.isArray(data?.models) ? data.models : [];
    const excludedPattern = /tts|image|imagen|veo|embedding|aqa|audio|live|robotics|computer-use|bisheng|gemma|thinking-exp/i;

    const candidates = rawModels
        .filter(m => {
            const name = m?.name || '';
            const methods = m?.supportedGenerationMethods || [];
            return (
                name.startsWith('models/gemini-') &&
                methods.includes('generateContent') &&
                !excludedPattern.test(name)
            );
        })
        .map(m => m.name.replace(/^models\//, ''));

    // Ordenar priorizando modelos Flash vigentes de generación más reciente (ej. gemini-3-flash, gemini-flash-latest, gemini-2.5-flash)
    const scoreModel = (id) => {
        const lower = id.toLowerCase();
        let score = 0;
        const verMatch = lower.match(/gemini-(\d+(?:\.\d+)?)/);
        if (verMatch) {
            score += parseFloat(verMatch[1]) * 100;
        } else if (lower.includes('latest')) {
            score += 280;
        }
        if (lower.includes('flash') && !lower.includes('lite')) score += 50;
        else if (lower.includes('flash-lite')) score += 35;
        else if (lower.includes('pro')) score += 20;

        if (!lower.includes('exp')) score += 10;
        return score;
    };

    candidates.sort((a, b) => scoreModel(b) - scoreModel(a));

    if (candidates.length > 0) {
        return candidates.slice(0, 5);
    }

    return ['gemini-flash-latest', 'gemini-3-flash-preview', 'gemini-2.5-flash'];
}

function parsePlanJson(rawText) {
    let cleaned = (rawText || '').replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
        cleaned = cleaned.slice(firstBrace, lastBrace + 1);
    }
    return JSON.parse(cleaned);
}

async function generateWithGemini(apiKey, focusText = '') {
    const prompt = `Sos el estratega de redes sociales y director creativo de "Rooster Espacio de Arte" (escuela de arte fundada en 2016 en Argentina).
Talleres que ofrece Rooster: Dibujo (presencial y virtual), Manga y Cómic, Cerámica, Animación 2D, Guion de Historietas, e Idiomas (Inglés e Italiano).
Diferenciales únicos de Rooster:
1) Es una de las pocas escuelas de arte con su propia app de dibujo digital llamada "RoosterDraw" (roosterdraw.com).
2) Su web cuenta con herramientas interactivas gratuitas para alumnos (Cabeza 3D con luz direccional, referencias anatómicas en múltiples ángulos, extractor de paletas).
Identidad visual en placas:
- Titulares cortos, potentes, en MAYÚSCULAS (fuente Bebas Neue).
- Se resaltan 1 a 3 palabras clave por placa envolviéndolas entre asteriscos, por ejemplo: "DIBUJAR NO ES *COPIAR* LO QUE VES, ES TRADUCIR LO QUE *SENTÍS*".
- Tono argentino cercano ("vos", "sumate", "guardá", "deslizá"), profesional, motivador y cero genérico.

${focusText ? `ENFOQUE PEDIDO PARA ESTA SEMANA: "${focusText}"` : 'ENFOQUE: Semana equilibrada para atraer seguidores del nicho artístico, aportar valor guardable/compartible y promocionar sutilmente los talleres y RoosterDraw.'}

Devolvé ÚNICAMENTE un JSON válido (sin bloques markdown \`\`\`json) con esta estructura exacta para los 7 días (Lunes a Domingo):
{
  "weekSummary": "Resumen breve de la estrategia de la semana",
  "days": [
    {
      "day": "Lunes",
      "strategyRole": "Objetivo del día (ej: Carrusel educativo guardable)",
      "post": {
        "category": "TIP DE DIBUJO",
        "title": "Título interno corto",
        "recommendedFormat": "carousel",
        "theme": "classic",
        "slides": [
          {
            "badge": "ETIQUETA CORTA OPCIONAL",
            "headline": "TITULAR CORTO EN MAYUSCULAS CON *PALABRAS* EN ASTERISCOS",
            "subtext": "Texto secundario breve opcional (máx 140 caracteres)",
            "showLogo": true,
            "isOutro": false,
            "showSocialIcons": false
          }
        ],
        "caption": "Texto listo para publicar en Instagram/Facebook con saltos de línea y llamado a la acción",
        "hashtags": "#RoosterEspacioDeArte #EscuelaDeDibujo ..."
      },
      "stories": [
        {
          "type": "Encuesta | Pregunta | Tip | Detrás de escena | Taller",
          "text": "Instrucción clara de qué subir en esta historia",
          "slideHeadline": "TEXTO CORTO LISTO CON *ASTERISCOS* POR SI QUIERE GENERAR LA PLACA DE HISTORIA EN 1 CLIC"
        }
      ]
    }
  ]
}
Reglas estrictas:
- Exactamente 7 días (Lunes a Domingo).
- En cada día, incluí entre 3 y 4 ideas en "stories".
- Para posts con recommendedFormat "carousel", incluí 4 o 5 slides (el último slide con "isOutro": true, "showSocialIcons": true, "showLogo": true invitará a guardar/compartir).
- Para posts con recommendedFormat "feed", incluí 1 slide potente.
- Si el post es de Cerámica, poné "theme": "ceramic", sino "classic".`;

    // Descubrir dinámicamente los modelos activos en la cuenta de Google AI Studio del usuario
    const modelsToTry = await resolveAvailableGeminiModels(apiKey);
    let primaryError = null;
    let lastError = null;

    for (const model of modelsToTry) {
        for (const configVariant of ['fast_json', 'plain_json', 'plain']) {
            try {
                const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
                const generationConfig = { temperature: 0.8 };
                if (configVariant === 'fast_json') {
                    generationConfig.responseMimeType = 'application/json';
                    generationConfig.thinkingConfig = { thinkingBudget: 0 };
                } else if (configVariant === 'plain_json') {
                    generationConfig.responseMimeType = 'application/json';
                }

                const res = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig
                    })
                });

                const data = await res.json();
                if (!res.ok) {
                    const msg = data?.error?.message || `HTTP ${res.status}`;
                    // Si el modelo no acepta thinkingConfig o responseMimeType, probar variante simple en el mismo modelo
                    if (configVariant !== 'plain' && res.status === 400 && /thinking|mime|json|generationConfig|Unknown name/i.test(msg)) {
                        continue;
                    }
                    if (res.status !== 404 && !primaryError) {
                        primaryError = `${msg} (${model})`;
                    }
                    lastError = `${msg} (${model})`;
                    break; // Pasar al siguiente modelo candidato
                }

                const parts = data?.candidates?.[0]?.content?.parts || [];
                const rawText = parts.map(p => p.text || '').join('\n').trim();
                if (!rawText) {
                    lastError = `Respuesta vacía de ${model}`;
                    break;
                }

                const parsed = parsePlanJson(rawText);
                if (parsed && Array.isArray(parsed.days) && parsed.days.length > 0) {
                    return {
                        source: 'gemini',
                        modelUsed: model,
                        weekSummary: parsed.weekSummary || `Planificación generada a medida con Gemini IA (${model}).`,
                        days: parsed.days
                    };
                }
            } catch (err) {
                lastError = `${err.message} (${model})`;
                if (configVariant === 'plain') break;
            }
        }
    }

    throw new Error(primaryError || lastError || 'No se pudo generar con Gemini IA');
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { mode = 'smart_bank', focus = '', customApiKey = '', seed = 0 } = body;

        if (mode === 'gemini') {
            const apiKey = (customApiKey || process.env.GEMINI_API_KEY || '').trim();
            if (!apiKey) {
                return NextResponse.json({
                    status: 'missing_key',
                    message: 'Para usar el modo Gemini IA, ingresá tu API Key gratuita de Google AI Studio (o configurá GEMINI_API_KEY en Vercel). También podés cambiar el switch a "Banco Inteligente Propio" sin clave.'
                }, { status: 400 });
            }

            try {
                const plan = await generateWithGemini(apiKey, focus);
                return NextResponse.json({ status: 'success', plan });
            } catch (geminiErr) {
                return NextResponse.json({
                    status: 'error',
                    message: `Error de Gemini IA: ${geminiErr.message}`
                }, { status: 502 });
            }
        }

        // Modo por defecto: Banco Inteligente Propio (Costo $0, instantáneo y sin clave)
        const plan = buildSmartBankWeek(focus, Number(seed) || 0);
        return NextResponse.json({ status: 'success', plan });
    } catch (error) {
        console.error('Social planner error:', error);
        return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
    }
}
