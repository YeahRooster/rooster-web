import { NextResponse } from 'next/server';

export const maxDuration = 60;

// ============================================================================
// BANCO INTELIGENTE DE ALTO VALOR ORGÁNICO (32+ publicaciones profundas + 7 sets variados de historias)
// Diseñado para educar, aportar valor real guardable/compartible y crecer en seguidores sin vender todo el tiempo.
// ============================================================================
const SMART_POST_POOL = [
    // --- 1. ANATOMÍA Y CONSTRUCCIÓN (100% VALOR ORGÁNICO) ---
    {
        isPromo: false,
        category: 'ANATOMÍA PRÁCTICA',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Cómo dibujar manos sin sufrir',
        slides: [
            {
                badge: 'ANATOMÍA SIMPLIFICADA',
                headline: 'DEJÁ DE SUFRIR\nDIBUJANDO *MANOS*:\nLA REGLA DE LOS\n*BLOQUES*',
                subtext: 'Un método simple para que nunca queden rígidas →',
                showLogo: true
            },
            {
                badge: 'PASO 1',
                headline: 'LA PALMA NO ES\nUN CUADRADO:\nES UN *TRAPECIO*\nCURVO',
                subtext: 'El nudillo del índice es el punto más alto y cae en diagonal suave hacia el meñique.',
                showLogo: false
            },
            {
                badge: 'PASO 2',
                headline: 'EL DEDO MEDIO\nMIDE *LO MISMO*\nQUE LA *PALMA*',
                subtext: 'Marcá esa medida total primero y después dividila a la mitad para ubicar la primera articulación.',
                showLogo: false
            },
            {
                badge: 'PASO 3',
                headline: 'AGRUPÁ LOS DEDOS\nDE A *PARES*\nPARA DAR *NATURALIDAD*',
                subtext: 'Cuando relajás la mano, el medio y el anular suelen juntarse mientras el índice y el meñique se separan apenas.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardá esta guía para tu próxima sesión de bocetos y compartila con alguien que esté practicando anatomía!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Las manos tienen más de 25 huesos, pero al bocetar solo necesitamos pensar en 3 grandes bloques: la caja de la palma, el triángulo del pulgar y el abanico de los dedos. ✋✏️\n\nUn gran ejercicio es dedicar 5 minutos a dibujar tu propia mano izquierda en distintas posiciones usando solo formas geométricas, sin hacer uñas ni arrugas.\n\n💾 Guardalo para tener la proporción siempre a mano.',
        hashtags: '#AnatomiaArtistica #ComoDibujarManos #TipsDeDibujo #Bocetos #FundamentosDelDibujo #Arte'
    },
    {
        isPromo: false,
        category: 'RETRATO & ROSTRO',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'La regla de los tercios del rostro',
        slides: [
            {
                badge: 'PROPORCIÓN FACIAL',
                headline: '¿POR QUÉ A VECES\nEL *ROSTRO* QUEDA\n"RARO" AUNQUE LOS\n*OJOS* ESTÉN BIEN?',
                subtext: 'Revisá estas 3 medidas clásicas →',
                showLogo: true
            },
            {
                badge: 'MEDIDA #1',
                headline: 'LOS *OJOS* VAN A LA\n*MITAD EXACTA*\nDE TODA LA CABEZA',
                subtext: 'El error más común es dibujarlos muy arriba olvidando el volumen del cráneo y el cabello.',
                showLogo: false
            },
            {
                badge: 'MEDIDA #2',
                headline: 'ENTRE OJO Y OJO\nENTRA *UN TERCER*\n*OJO* IMAGINARIO',
                subtext: 'Y desde esa esquina interna cae recto hacia abajo el ancho de las aletas de la nariz.',
                showLogo: false
            },
            {
                badge: 'MEDIDA #3',
                headline: 'LAS *OREJAS* VAN\nDESDE LAS *CEJAS*\nHASTA LA BASE DE\nLA *NARIZ*',
                subtext: 'Si la cabeza mira hacia arriba, las orejas bajan en perspectiva; si mira hacia abajo, las orejas suben.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Si te sirvió este repaso de proporciones, guardalo o compartilo para ayudar a más dibujantes!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Muchas veces borramos diez veces un ojo pensando que está mal dibujado, cuando en realidad el problema es la distancia respecto a la nariz o al cráneo. 👤📏\n\nEstas proporciones son el punto de partida estándar (después podés exagerarlas para caricatura, cómic o manga sabiendo qué regla estás rompiendo).\n\n¿Qué parte del rostro te resulta más difícil ubicar?',
        hashtags: '#Retrato #ProporcionesDelRostro #MetodoLoomis #DibujoDeRetrato #AprenderADibujar #TipsDeArte'
    },
    {
        isPromo: false,
        category: 'FIGURA HUMANA',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'El secreto para que tus poses no se caigan',
        slides: [
            {
                badge: 'EQUILIBRIO & POSE',
                headline: '¿TUS PERSONAJES\nPARECEN *CAERSE*\nO ESTAR *DUROS*?',
                subtext: 'Conocé la Línea de Gravedad y el Contrapposto →',
                showLogo: true
            },
            {
                badge: 'LA PLOMADA',
                headline: 'DEL HUECO DEL\n*CUELLO* AL PIE\nQUE *SOSTIENE* EL PESO',
                subtext: 'Trazá una línea vertical recta desde el centro de las clavículas: tiene que caer sobre el pie de apoyo.',
                showLogo: false
            },
            {
                badge: 'CONTRAPPOSTO',
                headline: 'HOMBROS Y CADERAS\nSE INCLINAN EN\nDIRECCIONES *OPUESTAS*',
                subtext: 'Cuando apoyás el peso en una sola pierna, esa cadera sube y el hombro de ese mismo lado baja para compensar.',
                showLogo: false
            },
            {
                badge: 'LÍNEA DE ACCIÓN',
                headline: 'ANTES DEL CUERPO,\nDIBUJÁ UNA SOLA\n*CURVA* EN "C" O "S"',
                subtext: 'Una sola línea fluida de cabeza a pies define toda la energía de la pose en 3 segundos.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardá este post para revisarlo cada vez que diseñes una pose de cuerpo completo!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Los escultores griegos y del Renacimiento descubrieron que nadie se para con los hombros y las caderas totalmente horizontales como un robot. 🏛️✏️\n\nCon solo inclinar levemente los hombros hacia un lado y la cadera hacia el opuesto (*contrapposto*), cualquier personaje parado cobra vida inmediatamente.',
        hashtags: '#FiguraHumana #PosesDeDibujo #GestureDrawing #Contrapposto #AnatomiaParaArtistas #Dibujo'
    },
    {
        isPromo: false,
        category: 'ROPA & PLIEGUES',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Cómo dibujar arrugas de la ropa con sentido',
        slides: [
            {
                badge: 'DIBUJO DE VESTUARIO',
                headline: 'NO INVENTES\n*ARRUGAS* AL AZAR\nEN LA *ROPA*',
                subtext: 'La tela siempre obedece a los puntos de tensión →',
                showLogo: true
            },
            {
                badge: 'REGLA DE ORO',
                headline: 'TODA ARRUGA NACE\nDE UN *PUNTO DE*\n*TENSIÓN*',
                subtext: 'Hombros, codos, rodillas y cintura son "ganchos" de donde cuelga o se estira la tela.',
                showLogo: false
            },
            {
                badge: 'COMPRESIÓN',
                headline: 'EN CODOS Y RODILLAS\nSE FORMAN PLIEGUES\nEN *ZIG-ZAG*',
                subtext: 'Donde el brazo o la pierna se dobla, la tela sobra y se apila alternando diagonales.',
                showLogo: false
            },
            {
                badge: 'GROSOR DE TELA',
                headline: 'TELA *FINA* = MUCHOS\nPLIEGUES. TELA *GRUESA*\n= POCOS Y GRANDES.',
                subtext: 'Una camisa de seda hace decenas de pliegues finos; una campera de jean o cuero hace 2 o 3 pliegues anchos.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: '¿Te sirvió? Guardalo para cuando tengas que vestir a tus personajes!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Uno de los saltos de calidad más grandes en ilustración y cómic aparece cuando dejamos de poner rayitas sueltas en la ropa y empezamos a pensar de dónde tira la gravedad. 👕✒️\n\nMenos pliegues pero bien ubicados siempre se leen mejor que veinte líneas sin dirección.',
        hashtags: '#DibujarRopa #Pliegues #DiseñoDeVestuario #Ilustracion #ComicArt #TutorialDibujo'
    },

    // --- 2. MATERIALES, TÉCNICA Y GRAFITO / TINTA (100% VALOR ORGÁNICO) ---
    {
        isPromo: false,
        category: 'MATERIALES DE ARTE',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Guía definitiva de graduación de lápices',
        slides: [
            {
                badge: 'CONOCÉ TUS HERRAMIENTAS',
                headline: '¿QUÉ SIGNIFICAN\nREALMENTE *2H, HB,*\n*2B* Y *6B* EN TUS\nLÁPICES?',
                subtext: 'Por qué sombrear con un solo lápiz limita tus dibujos →',
                showLogo: true
            },
            {
                badge: 'LA LETRA "H" (HARD)',
                headline: 'LÁPICES *H, 2H, 4H*:\nMINA DURA, TRAZO\n*CLARO Y LIMPIO*',
                subtext: 'Tienen más arcilla que grafito. Ideales para bocetar sin manchar la hoja y para luces muy sutiles.',
                showLogo: false
            },
            {
                badge: 'LA LETRA "B" (BLACK)',
                headline: 'LÁPICES *2B, 4B, 6B, 8B*:\nMINA BLANDA Y\n*NEGROS PROFUNDOS*',
                subtext: 'Tienen más grafito. Te dan oscuridad intensa sin tener que apretar ni lastimar el papel.',
                showLogo: false
            },
            {
                badge: 'ERROR TÍPICO',
                headline: 'APRETAR UN *HB*\nEN VEZ DE PASAR\nA UN *4B* O *6B*',
                subtext: 'Si apretás un HB, el grafito brilla como espejo y hunde el papel. Cambiá a un lápiz más blando y dejá que haga el trabajo.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardá esta guía básica de grafito y compartila con quien esté armando su cartuchera!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Con solo 3 lápices bien elegidos (por ejemplo un **2H** para estructura, un **2B** para tonos medios y un **6B** para acentos de sombra profunda) podés lograr un rango de contraste enorme sin romper el papel. ✏️🖤\n\n¿Cuál es tu graduación de lápiz favorita para bocetar?',
        hashtags: '#LapicesDeDibujo #Grafito #MaterialesDeArte #Sombreado #DibujoRealista #TipsParaArtistas'
    },
    {
        isPromo: false,
        category: 'ENTINTADO & LÍNEA',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'El secreto del valor de línea en tinta',
        slides: [
            {
                badge: 'TÉCNICA DE ENTINTADO',
                headline: 'CÓMO DAR *VOLUMEN*\nUSANDO *SOLO LÍNEAS*\n(SIN SOMBREAR)',
                subtext: 'El poder del grosor o "valor de línea" →',
                showLogo: true
            },
            {
                badge: 'REGLA #1: LA LUZ',
                headline: 'LÍNEA *FINA* DONDE\nPEGA LA *LUZ*, GRUESA\nEN LA *SOMBRA*',
                subtext: 'Engrosar apenas la parte inferior de la mandíbula, nariz o brazo sugiere sombra instantáneamente.',
                showLogo: false
            },
            {
                badge: 'REGLA #2: PROFUNDIDAD',
                headline: 'GRUESO *ADELANTE*,\nFINO EN EL *FONDO*',
                subtext: 'Lo que está cerca de la cámara lleva contornos más potentes; los edificios o árboles lejanos llevan líneas finísimas.',
                showLogo: false
            },
            {
                badge: 'TIP DE PULSO',
                headline: 'MIRÁ HACIA *DONDE*\n*VAS*, NO LA PUNTA DE\nLA ESTILÓGRAFA',
                subtext: 'Igual que al andar en bici: si mirás el punto de llegada y hacés el trazo de un solo movimiento, la línea sale limpia.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Si amás la tinta y el blanco y negro, guardá este post para tu próximo entintado!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Un dibujo entintado con el mismo grosor de microfibra en todos lados suele verse plano como un libro para colorear. En cambio, variar el peso de la línea crea luz, peso y distancia casi por arte de magia. 🖋️✨\n\n¿Con qué preferís entintar: microfibra, plumín, pincel o digital?',
        hashtags: '#Entintado #Inking #ValorDeLinea #LineArt #Historieta #MangaArt #TintaChina'
    },
    {
        isPromo: false,
        category: 'PAPELES & SOPORTES',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Cómo elegir el gramaje del papel',
        slides: [
            {
                badge: 'GUÍA DE MATERIALES',
                headline: '¿90g, 150g O *300g*?\nCÓMO ELEGIR EL\n*PAPEL CORRECTO*',
                subtext: 'Que una mala hoja no arruine un buen dibujo →',
                showLogo: true
            },
            {
                badge: '80g A 100g',
                headline: 'PAPEL DE *BOCETO*\nY PRÁCTICA DIARIA',
                subtext: 'Ideal para lápiz rápido y soltar la mano sin miedo a "gastar hoja cara". No soporta agua ni muchas capas.',
                showLogo: false
            },
            {
                badge: '150g A 200g',
                headline: 'EL TODO TERRENO:\n*TINTA, MARCADORES*\nY GRAFITO FINAL',
                subtext: 'Resiste borrados repetidos, microfibras y tinta china sin ondularse ni traspasar al dorso.',
                showLogo: false
            },
            {
                badge: '300g (Y ALGODÓN)',
                headline: 'PARA *ACUARELA*,\nACRÍLICO Y TÉCNICAS\n*HÚMEDAS*',
                subtext: 'Absorbe el agua manteniendo la superficie firme para hacer lavados y degradados limpios.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardá esta guía rápida para la próxima vez que vayas a la librería artística!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'A veces pensamos que no nos sale una técnica (como acuarela o marcadores) y el verdadero culpable es estar usando una hoja de 90 gramos que se rompe o absorbe mal. 📄🎨\n\nElegir el soporte adecuado te ahorra la mitad de la frustración.',
        hashtags: '#PapelDeDibujo #Acuarela #MaterialesArtisticos #LibreriaArtistica #TipsDeArte #IlustracionTradicional'
    },

    // --- 3. COLOR, LUZ Y COMPOSICIÓN (100% VALOR ORGÁNICO) ---
    {
        isPromo: false,
        category: 'TEORÍA DEL COLOR',
        recommendedFormat: 'carousel',
        theme: 'royal',
        title: 'Por qué no sombrear con negro puro',
        slides: [
            {
                badge: 'SECRETO DE COLOR',
                headline: 'POR QUÉ SOMBREAR\nCON *NEGRO PURO*\n"ENSUCIA" TUS\n*ILUSTRACIONES*',
                subtext: 'Y qué usar en su lugar para que tus colores vibren →',
                showLogo: true
            },
            {
                badge: 'EL PROBLEMA',
                headline: 'EL NEGRO MATA LA\n*SATURACIÓN* Y LO\nDEJA *GRISÁCEO*',
                subtext: 'Por ejemplo: amarillo + negro no da una sombra cálida, da un verde oliva apagado y sin vida.',
                showLogo: false
            },
            {
                badge: 'LA SOLUCIÓN',
                headline: 'LUZ *CÁLIDA* =\nSOMBRAS *FRÍAS*\n(Y VICEVERSA)',
                subtext: 'Para sombrear un amarillo o piel iluminada por el sol, desplazá el tono hacia naranjas rojizos, rosas oscuros o violetas.',
                showLogo: false
            },
            {
                badge: 'LA REGLA EN EL CÍRCULO',
                headline: 'GIRA LA RUEDA DE\nCOLOR HACIA EL\n*AZUL* O *VIOLETA*',
                subtext: 'En vez de bajar recto hacia el negro, movete un paso en el círculo cromático hacia los azules/púrpuras mientras oscurecés.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Probá este cambio en tu próxima pintura o ilustración digital y guardá el post!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'En la naturaleza casi ninguna sombra es gris o negra pura, porque siempre recibe el reflejo azulado del cielo o el rebote de color de los objetos cercanos. 🌈🖌️\n\nHacé la prueba hoy mismo: sombreá un objeto cálido usando un violeta o azul desaturado y vas a ver cómo cobra vida al instante.',
        hashtags: '#TeoriaDelColor #PinturaDigital #Acuarela #Ilustracion #Colorimetria #TipsDePintura'
    },
    {
        isPromo: false,
        category: 'COMPOSICIÓN VISUAL',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'La línea de horizonte cuenta emociones',
        slides: [
            {
                badge: 'NARRATIVA & CÁMARA',
                headline: 'DÓNDE PONÉS EL\n*HORIZONTE* CAMBIA\nTODA LA *EMOCIÓN*\nDE TU ESCENA',
                subtext: 'Lenguaje de cine aplicado al dibujo y al cómic →',
                showLogo: true
            },
            {
                badge: 'CONTRAPICADO (BAJO)',
                headline: 'HORIZONTE *BAJO*:\nPODER, ÉPICA Y\n*GRANDEZA*',
                subtext: 'La cámara mira desde abajo hacia arriba. Hace que un personaje o edificio se sienta gigante e imponente.',
                showLogo: false
            },
            {
                badge: 'PICADO (ALTO)',
                headline: 'HORIZONTE *ALTO*:\nSOLEDAD, VÉRTIGO O\n*VULNERABILIDAD*',
                subtext: 'Miramos la escena desde arriba. Muestra todo el entorno y hace que el personaje se vea pequeño frente al mundo.',
                showLogo: false
            },
            {
                badge: 'PLANO HOLANDÉS',
                headline: 'HORIZONTE *INCLINADO*:\nTENSIÓN, ACCIÓN O\n*CAOS*',
                subtext: 'Inclinar la línea de horizonte 15 o 20 grados rompe la calma y genera sensación inmediata de peligro o velocidad.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardalo como machete de encuadres para tus ilustraciones y páginas de historieta!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Antes de dibujar un personaje, preguntate desde qué altura lo está mirando el espectador. Cambiar la altura de la "cámara" transforma una pose común en una escena cinematográfica. 🎬📐\n\n¿Qué ángulo te gusta más usar en tus dibujos?',
        hashtags: '#Perspectiva #ComposicionVisual #Storyboarding #Comic #Manga #NarrativaVisual'
    },

    // --- 4. CERÁMICA Y ESCULTURA (100% VALOR ORGÁNICO, CERO VENTA) ---
    {
        isPromo: false,
        category: 'SABERES DE CERÁMICA',
        recommendedFormat: 'carousel',
        theme: 'ceramic',
        title: '¿Por qué explotan las piezas en el horno?',
        slides: [
            {
                badge: 'MITOS DEL HORNO',
                headline: '¿POR QUÉ *EXPLOTA*\nUNA PIEZA DE\n*CERÁMICA* EN EL\nHORNO?',
                subtext: 'Spoiler: no es solo por una burbuja de aire →',
                showLogo: true
            },
            {
                badge: 'LA CAUSA REAL',
                headline: 'EL VERDADERO\nCULPABLE ES LA\n*HUMEDAD* ATRAPADA',
                subtext: 'A los 100°C el agua dentro del barro se convierte en vapor y se expande más de 1.500 veces su volumen.',
                showLogo: false
            },
            {
                badge: '¿Y LAS BURBUJAS?',
                headline: 'EL AIRE *SOLO* NO\nEXPLOTA, PERO GUARDA\n*HUMEDAD* EN PAREDES\nGRUESAS',
                subtext: 'Una pieza hueca cerrada pero 100% seca puede hornearse; una pieza fría al tacto (aún húmeda) estalla.',
                showLogo: false
            },
            {
                badge: 'EL TEST DEL CACHETAZO',
                headline: 'APOYÁ LA PIEZA EN\nTU *MEJILLA*: SI SE\nSIENTE *FRÍA*, AÚN\nTIENE AGUA',
                subtext: 'Dejala secar lento, lejos del sol directo, y ahuecá siempre las esculturas de más de 2 cm de espesor.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Compartilo con alguien que ame la cerámica para salvar piezas del horno!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Uno de los grandes misterios cuando empezamos con el barro: ¿fue el aire o fue el agua? 🏺🔥\n\nLa paciencia en el secado es el 50% del éxito de una pieza cerámica. Si al acercarla a la piel de la cara todavía se siente fresca, necesita unos días más antes de entrar a bizcocho.',
        hashtags: '#Ceramica #TipsDeCeramica #Alfareria #HornoCeramico #Barro #ArteCeramico #Ceramista'
    },
    {
        isPromo: false,
        category: 'TÉCNICA CERÁMICA',
        recommendedFormat: 'carousel',
        theme: 'ceramic',
        title: 'El punto cuero en la arcilla',
        slides: [
            {
                badge: 'ETAPAS DEL BARRO',
                headline: 'QUÉ ES EL *"PUNTO*\n*CUERO"* Y POR QUÉ\nES EL MOMENTO\n*MÁGICO*',
                subtext: 'El instante exacto donde todo ceramista quiere trabajar →',
                showLogo: true
            },
            {
                badge: '¿CÓMO SE SIENTE?',
                headline: 'FIRME AL TACTO,\nNO SE *DEFORMA*, PERO\nAÚN SE PUEDE *TALLAR*',
                subtext: 'La arcilla perdió parte de su agua: ya sostiene su propio peso sin hundirse, pero sigue fresca y oscura.',
                showLogo: false
            },
            {
                badge: '¿PARA QUÉ SIRVE?',
                headline: 'PEGAR *ASAS*,\nESGRAFIAR, *BRUÑIR*\nY RETORNAR BASES',
                subtext: 'Es el momento ideal para coser con barbotina dos partes con el mismo nivel de humedad para que no se rajen.',
                showLogo: false
            },
            {
                badge: 'TRUCO DE TALLER',
                headline: 'ENVOLVELA EN *BOLSA*\nCERRADA PARA\n*CONGELAR* ESE PUNTO',
                subtext: 'Bien tapada sin corrientes de aire, la pieza mantiene su humedad pareja durante varios días.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardá este tip de taller para tus próximas piezas en cerámica!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Si intentás pegar el asa de una taza cuando el cuerpo está demasiado blando, se deforma; si lo hacés cuando ya está seco ("hueso"), se raja al secar. El **punto cuero** es ese equilibrio perfecto. 🏺✨\n\n¿Cuál es tu etapa favorita al trabajar una pieza: modelar, bruñir o esmaltar?',
        hashtags: '#PuntoCuero #CeramicaArtesanal #ModeladoEnArcilla #TazasDeCeramica #TallerCeramico #Oficio'
    },
    {
        isPromo: false,
        category: 'OFICIO & BARRO',
        recommendedFormat: 'feed',
        theme: 'ceramic',
        title: 'El tiempo del barro',
        slides: [
            {
                headline: 'LA *CERÁMICA*\nTE ENSEÑA LO QUE\nLAS PANTALLAS\nOLVIDARON:\n*PACIENCIA* Y *PRESENCIA.*',
                subtext: '',
                showLogo: true
            }
        ],
        caption: 'El barro no entiende de apuros. Si apurás el secado al sol, se agrieta. Si subís el horno de golpe, se rompe. Trabajar con tierra y agua nos obliga a bajar un cambio y disfrutar cada etapa con las manos. 🏺🤲\n\nEtiquetá a esa persona que ama crear con las manos.',
        hashtags: '#Ceramica #ArteConLasManos #SlowArt #Alfareria #Creatividad #CeramicaHechaAMano'
    },

    // --- 5. ANIMACIÓN 2D, MANGA Y GUION (100% VALOR ORGÁNICO) ---
    {
        isPromo: false,
        category: 'ANIMACIÓN 2D',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: '2 principios que hacen viva una animación',
        slides: [
            {
                badge: 'SECRETOS DE ANIMACIÓN',
                headline: 'POR QUÉ UNA\n*ANIMACIÓN* SE VE\nFLUÍDA Y CON *PESO*',
                subtext: '2 principios clásicos de animación 2D →',
                showLogo: true
            },
            {
                badge: '1. ANTICIPACIÓN',
                headline: 'PARA IR *ADELANTE*,\nPRIMERO MOVETE\nHACIA *ATRÁS*',
                subtext: 'Nadie salta sin agacharse antes ni lanza un golpe sin llevar el brazo atrás. Ese cuadro previo prepara al ojo.',
                showLogo: false
            },
            {
                badge: '2. ESTIRAR Y ENCOGER',
                headline: '*SQUASH & STRETCH*\nMANTENIENDO EL\nMISMO *VOLUMEN*',
                subtext: 'Cuando una pelota cae rápido se estira; al chocar contra el piso se aplasta hacia los costados sin crecer de tamaño.',
                showLogo: false
            },
            {
                badge: 'DATO CURIOSO',
                headline: 'UN *PARPADEO*\nNATURAL LLEVA SOLO\n*3 A 5 CUADROS*',
                subtext: 'Cierra rápido (1 o 2 cuadros) y abre un poquito más suave. Ese detalle le da alma a cualquier personaje.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardalo si te apasiona la animación cuadro a cuadro!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Desde los pioneros del cine animado hasta el anime actual, estos principios siguen intactos porque imitan cómo percibimos la física y la energía en la vida real. 🎬✏️\n\n¿Cuál fue la película o serie animada que te hizo enamorarte de la animación?',
        hashtags: '#Animacion2D #PrincipiosDeAnimacion #FrameByFrame #2DAnimation #ArteAnimado #Dibujo'
    },
    {
        isPromo: false,
        category: 'GUION & NARRATIVA',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Cómo escribir una escena que atrape',
        slides: [
            {
                badge: 'NARRATIVA & CÓMIC',
                headline: 'LA REGLA DE ORO\nDEL *CÓMIC*: MOSTRÁ,\nNO *EXPLIQUES*',
                subtext: 'Cómo hacer que tus páginas atrapen al lector →',
                showLogo: true
            },
            {
                badge: 'IMAGEN VS TEXTO',
                headline: 'SI EL DIBUJO YA LO\n*MUESTRA*, EL GLOBO\nDE TEXTO *SOBRA*',
                subtext: 'Evitá que el personaje diga "¡Estoy furioso!" si su puño cerrado y su expresión ya lo gritan en la viñeta.',
                showLogo: false
            },
            {
                badge: 'UNA ACCIÓN POR VIÑETA',
                headline: 'UN *SOLO MOMENTO*\nCLARO POR CADA\n*VIÑETA*',
                subtext: 'Querer meter tres acciones distintas en el mismo cuadro confunde el tiempo de lectura.',
                showLogo: false
            },
            {
                badge: 'EL "PAGE-TURNER"',
                headline: 'DEJÁ LA *SORPRESA*\nAL DAR VUELTA LA\n*PÁGINA*',
                subtext: 'Terminá la última viñeta con una pregunta visual o tensión para que el lector necesite pasar a la siguiente hoja.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardá estos principios de narrativa gráfica para tus propias historias!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'En la historieta y el manga, el texto y el dibujo bailan juntos: cuando los dos repiten exactamente lo mismo, el ritmo se frena; cuando se complementan, la historia vuela. 📖🖋️\n\n¿Sos de leer más cómic argentino/americano, europeo o manga?',
        hashtags: '#GuionDeComic #NarrativaGrafica #Historieta #MangaCreator #Storytelling #EscribirHistorias'
    },

    // --- 6. HISTORIA DEL ARTE, MAESTROS Y HÁBITOS CREATIVOS (100% VALOR ORGÁNICO) ---
    {
        isPromo: false,
        category: 'TRUCOS DE ESTUDIO',
        recommendedFormat: 'carousel',
        theme: 'royal',
        title: 'El truco del espejo de Leonardo da Vinci',
        slides: [
            {
                badge: 'TRUCO DE MAESTROS',
                headline: 'POR QUÉ TU DIBUJO\nSE VE *BIEN* HOY Y\n*TORCIDO* MAÑANA',
                subtext: 'El truco de Da Vinci que seguimos usando 500 años después →',
                showLogo: true
            },
            {
                badge: 'CEGUERA DE ARTISTA',
                headline: 'DESPUÉS DE *30 MIN*\nTU CEREBRO SE\n*ACOSTUMBRA* AL ERROR',
                subtext: 'Al mirar fijo la misma hoja, la mente "corrige" automáticamente las asimetrías y dejás de notarlas.',
                showLogo: false
            },
            {
                badge: 'EN PAPEL',
                headline: 'MIRÁ TU HOJA FRENTE\nA UN *ESPEJO* O A\n*CONTRALUZ*',
                subtext: 'Al invertir la imagen de izquierda a derecha, cualquier ojo caído o eje inclinado salta a la vista en 1 segundo.',
                showLogo: false
            },
            {
                badge: 'EN DIGITAL',
                headline: 'USÁ EL ATAJO DE\n*ESPEJAR LIENZO*\nCADA 10 MINUTOS',
                subtext: 'Si un retrato funciona tanto al derecho como espejado, la estructura está sólida.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: '¿Alguna vez te dio un mini infarto al espejar un dibujo? Comentá abajo y guardalo!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Todos pasamos por ese momento de terror al voltear el lienzo o poner la hoja frente al espejo y ver que la cara estaba inclinada 15 grados. 😂🪞\n\nYa Leonardo da Vinci escribía en sus tratados que el espejo es el "verdadero maestro" del pintor porque refresca el ojo al instante.',
        hashtags: '#TipsDeDibujo #LeonardoDaVinci #Retrato #ArteDigital #DibujoTradicional #SecretosDeArtista'
    },
    {
        isPromo: false,
        category: 'CULTURA & MAESTROS',
        recommendedFormat: 'carousel',
        theme: 'editorial',
        title: 'Alberto Breccia y la experimentación',
        slides: [
            {
                badge: 'MAESTROS DEL TRAZO',
                headline: 'DIBUJAR CON\n*HOJITAS DE AFEITAR*\nY *ESCARBADIENTES*',
                subtext: 'La lección de libertad creativa de Alberto Breccia →',
                showLogo: true
            },
            {
                badge: 'ROMPER EL MOLDE',
                headline: 'CUANDO YA DOMINABA\nEL *PINCEL*, DECIDIÓ\n*DESAPRENDER*',
                subtext: 'En obras como Mort Cinder o El Eternauta (1969), Breccia cambió el trazo clásico por texturas expresivas únicas.',
                showLogo: false
            },
            {
                badge: 'HERRAMIENTAS INSÓLITAS',
                headline: 'COLLAGE, ESPONJAS,\nACRÍLICO Y *FILO*\nENTINTADO',
                subtext: 'Entintaba el borde de una gillette para estampar líneas rectas vibrantes e imposibles de hacer con pluma.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'El material no hace al artista: la curiosidad sí. Guardá y compartí cultura gráfica!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Por él celebramos cada 10 de noviembre el Día del Dibujante en Argentina. Alberto Breccia demostró que en el arte nunca se llega a un techo: siempre se puede experimentar con lo que tenés sobre la mesa. 🖋️🇦🇷\n\n¿Conocías *Mort Cinder* o *Perramus*?',
        hashtags: '#AlbertoBreccia #HistorietaArgentina #CulturaGrafica #ArteArgentino #Entintado #Comic'
    },
    {
        isPromo: false,
        category: 'PSICOLOGÍA DEL ARTISTA',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Por qué sentís que dibujás peor cuando estás mejorando',
        slides: [
            {
                badge: 'MENTALIDAD CREATIVA',
                headline: 'SI SENTÍS QUE TUS\nDIBUJOS ESTÁN *MAL*,\nES UNA *BUENA SEÑAL*',
                subtext: 'La curva oculta entre el Ojo y la Mano →',
                showLogo: true
            },
            {
                badge: 'LA BRECHA',
                headline: 'TU *OJO* Y TU *MANO*\nNO MEJORAN AL\nMISMO TIEMPO',
                subtext: 'Primero mejora tu capacidad de observación (ves errores que antes no veías) y recién después la mano la alcanza.',
                showLogo: false
            },
            {
                badge: 'LA FRUSTRACIÓN',
                headline: 'NO DIBUJÁS *PEOR*:\nAHORA TENÉS MEJOR\n*CRITERIO VISUAL*',
                subtext: 'Cuando sentís frustración frente a un dibujo tuyo, significa que tu ojo acaba de subir de nivel.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'No abandones justo antes del salto. Guardá este recordatorio para los días difíciles!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Este ciclo le pasa absolutamente a todos los artistas durante toda la vida: primero sube tu ojo crítico (y de golpe nada te convence), y unas semanas de práctica después, tu mano da el salto y lo alcanza. 📈✏️\n\nGuardalo para releerlo en esos días en que ningún boceto te cierra.',
        hashtags: '#MentalidadDeArtista #AprenderADibujar #ProcesoCreativo #BloqueoCreativo #Ilustradores #Arte'
    },
    {
        isPromo: false,
        category: 'FRASE ARTÍSTICA',
        recommendedFormat: 'feed',
        theme: 'classic',
        title: 'Traducir lo que sentís',
        slides: [
            {
                headline: 'DIBUJAR NO ES\n*COPIAR* LO QUE\nVES, ES TRADUCIR\nLO QUE *SENTÍS*',
                subtext: '',
                showLogo: true
            }
        ],
        caption: 'Para copiar exactamente la realidad ya existen las cámaras de fotos. Lo valioso de un dibujo son las decisiones que tomás vos: qué enfatizás, qué simplificás y qué energía tiene tu trazo. ✨✏️',
        hashtags: '#Arte #Dibujo #Ilustracion #Creatividad #ExpresionArtistica #Sketch'
    },
    {
        isPromo: false,
        category: 'FRASE ARTÍSTICA',
        recommendedFormat: 'feed',
        theme: 'royal',
        title: 'El cuaderno de bocetos',
        slides: [
            {
                headline: 'TU *SKETCHBOOK*\nNO ES UN MUSEO.\nES UN *LABORATORIO*\nPARA *EQUIVOCARSE.*',
                subtext: '',
                showLogo: true
            }
        ],
        caption: 'El miedo a "arruinar un cuaderno lindo" nos frena más que la falta de tiempo. Permitite hacer páginas desprolijas, tachar, probar mezclas raras y soltar la mano sin presión de mostrarlo. 📓🖊️\n\n¿Sos de terminar tus cuadernos de bocetos o tenés cinco empezados a la vez? 😅',
        hashtags: '#Sketchbook #CuadernoDeBocetos #PracticaArtistica #Bocetar #Dibujantes #ArteDiario'
    },
    {
        isPromo: false,
        category: 'EJERCICIO RÁPIDO',
        recommendedFormat: 'feed',
        theme: 'classic',
        title: 'Ejercicio de observación de 5 minutos',
        slides: [
            {
                badge: 'EJERCICIO DEL DÍA',
                headline: 'DIBUJÁ UN OBJETO\nMIRANDO *SOLO AL*\n*OBJETO* Y NUNCA\nA LA *HOJA*',
                subtext: 'Contorno ciego: 3 minutos para entrenar la conexión ojo-mano.',
                showLogo: true
            }
        ],
        caption: 'Se llama **dibujo de contorno ciego** y es uno de los mejores calentamientos que existen. Va a salir rarísimo y divertido (esa es la idea), pero apaga el piloto automático del cerebro y te enseña a observar bordes reales. 👀✏️\n\nProbalo hoy durante 3 minutos antes de empezar a trabajar.',
        hashtags: '#EjerciciosDeDibujo #ContornoCiego #Observacion #DibujoDelNatural #CalentamientoArtistico'
    },
    {
        isPromo: false,
        category: 'PERSPECTIVA FÁCIL',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Cómo dibujar objetos cilíndricos sin que queden planos',
        slides: [
            {
                badge: 'FUNDAMENTOS 3D',
                headline: 'EL ERROR Nº1 AL\nDIBUJAR *TAZAS,*\n*VASOS* Y CILINDROS',
                subtext: 'Cómo dominar las elipses en perspectiva →',
                showLogo: true
            },
            {
                badge: 'EL ERROR',
                headline: 'HACER LA BASE\n*RECTA* O CON\nPUNTAS *FILOSAS*',
                subtext: 'Una elipse nunca tiene esquinas puntiagudas como un ojo almendrado: sus extremos siempre son curvos y suaves.',
                showLogo: false
            },
            {
                badge: 'LA REGLA CLAVE',
                headline: 'CUANTO MÁS *ABAJO*\nDE TUS OJOS, MÁS\n*ABIERTA* ES LA ELIPSE',
                subtext: 'La base de una taza apoyada en la mesa siempre tiene una curva un poquito más pronunciada que la boca superior.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Un detalle chiquito que cambia por completo tus bodegones y fondos. Guardalo!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Mirá una taza o botella sobre tu escritorio ahora mismo: vas a notar que la curva de abajo se arquea un poco más que la de arriba porque está más lejos de la altura de tus ojos. ☕📐\n\nAplicar eso en tus dibujos da sensación inmediata de tridimensionalidad.',
        hashtags: '#Perspectiva #DibujoBasico #Elipses #Bodegon #FundamentosDeArte #DibujoTecnicoArtistico'
    },
    {
        isPromo: false,
        category: 'LUZ Y VOLUMEN',
        recommendedFormat: 'carousel',
        theme: 'classic',
        title: 'Las 4 zonas de una sombra realista',
        slides: [
            {
                badge: 'ESTUDIO DE LUZ',
                headline: 'LA SOMBRA NO ES\nUN *BLOQUE PLANO*:\nTIENE *4 ZONAS*',
                subtext: 'Cómo lograr volumen escultórico en cualquier dibujo →',
                showLogo: true
            },
            {
                badge: '1. MEDIO TONO',
                headline: 'LA TRANSICIÓN\nSUAVE DONDE LA\nFORMA *GIRA*',
                subtext: 'Es la zona donde la luz empieza a rozar de costado antes de perderse en la oscuridad.',
                showLogo: false
            },
            {
                badge: '2. JORoba DE SOMBRA',
                headline: 'EL *NÚCLEO* (CORE\nSHADOW) ES LA FRANJA\nMÁS *OSCURA*',
                subtext: 'Justo donde termina la luz directa aparece una banda más intensa: no llega ni el foco ni el rebote del piso.',
                showLogo: false
            },
            {
                badge: '3. LUZ DE REBOTE',
                headline: 'ADENTRO DE LA\nSOMBRA SIEMPRE HAY\nUN *REFLEJO SUAVE*',
                subtext: 'La mesa o la pared rebota un poquito de luz hacia la parte inferior del objeto (¡ojo: nunca más clara que la zona iluminada!).',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Guardá este mapa de luz y sombra para tus próximos estudios de volumen!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Si agregás esa sutil **luz de rebote** en el borde en sombra de una esfera, un rostro o un pliegue, el objeto deja de parecer pegado al fondo y cobra volumen real al instante. 💡🌑',
        hashtags: '#Claroscuro #LuzYSombra #Sombreado #Volumen #DibujoAcademico #Ilustracion'
    },

    // --- 7. DIFUSIÓN SUTIL / ECOSISTEMA (SOLO SE INCLUYEN SI ELIGE MODO EQUILIBRADO) ---
    {
        isPromo: true,
        category: 'ECOSISTEMA DIGITAL',
        recommendedFormat: 'carousel',
        theme: 'royal',
        title: 'Herramientas digitales gratuitas para practicar',
        slides: [
            {
                badge: 'RECURSOS PARA ARTISTAS',
                headline: '¿NO ENCONTRÁS LA\n*POSE* O EL ÁNGULO\nDE *LUZ* QUE BUSCÁS?',
                subtext: 'Herramientas abiertas para estudiar desde casa →',
                showLogo: true
            },
            {
                badge: 'ILUMINACIÓN 3D',
                headline: 'ESTUDIÁ LOS PLANOS\nDEL ROSTRO CON\n*LUZ DIRECCIONAL*',
                subtext: 'Mover un foco en tiempo real sobre una cabeza facetada 3D te ayuda a entender sombras complejas en segundos.',
                showLogo: false
            },
            {
                badge: 'DIBUJO DIGITAL',
                headline: 'Y SI DIBUJÁS EN\nPC: PROBÁ *ROOSTERDRAW*\nEN *ROOSTERDRAW.COM*',
                subtext: 'Nuestro programa liviano con capas, estabilizador de línea y pinceles pensados por dibujantes.',
                showLogo: false
            },
            {
                isOutro: true,
                subtext: 'Tenés el acceso libre a las herramientas en el link de nuestro perfil!',
                showSocialIcons: true,
                showLogo: true
            }
        ],
        caption: 'Armamos herramientas web de estudio (como el visor 3D de iluminación facial y referencias en distintos ángulos) y nuestra propia app **RoosterDraw** para acompañar la práctica diaria de cualquier dibujante. 💻✏️\n\nPodés probarlas desde el enlace en nuestra bio.',
        hashtags: '#RoosterDraw #HerramientasDeDibujo #CabezaAsaro #DibujoDigital #ReferenciasDeDibujo'
    },
    {
        isPromo: true,
        category: 'ESPACIO CREATIVO',
        recommendedFormat: 'feed',
        theme: 'classic',
        title: 'Aprender acompañado en taller',
        slides: [
            {
                badge: 'COMUNIDAD ARTÍSTICA',
                headline: 'CREAR *SOLO* EN CASA\nESTÁ BUENO.\nCREAR EN *TALLER*\nTE *TRANSFORMA.*',
                subtext: 'Dibujo • Manga • Cerámica • Animación 2D • Guion • Idiomas',
                showLogo: true
            }
        ],
        caption: 'Compartir mesa con personas a las que les apasiona lo mismo que a vos multiplica las ganas de crear y acelera muchísimo el aprendizaje. 🎨✨\n\nSi querés conocer horarios y modalidades de nuestros talleres en Rooster, podés consultarnos por mensaje o verlos en la web.',
        hashtags: '#TalleresDeArte #EspacioCreativo #ClasesDeDibujo #TallerDeCeramica #TallerDeManga #RoosterEspacioDeArte'
    }
];

const DAILY_STORIES_SETS = [
    [
        { type: 'Trivia Técnica', text: 'Quiz rápido: ¿Dónde se ubican los ojos en una cabeza humana vista de frente? [ A) En el tercio superior | B) Justo a la mitad ✅ ]', slideHeadline: 'TRIVIA RÁPIDA:\n¿A QUÉ ALTURA VAN\nLOS *OJOS* EN LA\n*CABEZA*?' },
        { type: 'Micro-Hábito', text: 'Tip de calentamiento: antes de empezar una obra final, hacé 2 minutos de círculos y elipses moviendo el hombro, no solo los dedos.', slideHeadline: 'CALENTÁ *2 MINUTOS*\nMOVIENDO EL *HOMBRO*\nANTES DE EMPEZAR' },
        { type: 'Encuesta Creativa', text: 'Encuesta: ¿Qué preferís para bocetar ideas rápidas? [ ✏️ Lápiz de grafito | 🖊️ Birome sin poder borrar ]', slideHeadline: 'PARA BOCETAR:\n¿*LÁPIZ* Y GOMA\nO *BIROME* DIRECTO?' }
    ],
    [
        { type: 'Caja de Duda Técnica', text: 'Sticker de preguntas: "¿Qué parte del dibujo sentís que hoy te frena más? (manos, perspectiva, sombra, color...)" — elegí 2 respuestas para contestar con un tip.', slideHeadline: '¿QUÉ PARTE DEL\n*DIBUJO* TE CUESTA\nMÁS *HOY*?' },
        { type: 'Dato Curioso', text: 'Curiosidad histórica: antes de que existiera la goma de caucho (1770), los artistas borraban el carboncillo usando miga de pan fresco.', slideHeadline: '¿SABÍAS QUE ANTES\nSE BORRABA CON\n*MIGA DE PAN*?' },
        { type: 'Observación', text: 'Foto de un objeto cotidiano con sombra marcada en tu mesa: "Miren la luz de rebote que se forma abajo en la sombra".', slideHeadline: 'ENTRENAR EL *OJO*\nCON LA LUZ DE\nTODOS LOS *DÍAS*' }
    ],
    [
        { type: 'Cerámica / Material', text: 'Tip de cerámica: recordá tapar bien los bordes de tus piezas en proceso para que no sequen más rápido que la base.', slideHeadline: 'TIP DE *CERÁMICA*:\nSECADO LENTO =\nCERO *GRIETAS*' },
        { type: 'Encuesta de Color', text: 'Encuesta visual: ¿Qué te atrae más al mirar una obra? [ 🖤 Alto contraste Blanco y Negro | 🎨 Paleta llena de color ]', slideHeadline: '¿QUÉ TE ATRAE MÁS?\n¿*BLANCO Y NEGRO*\nO PURO *COLOR*?' },
        { type: 'Compartir Post', text: 'Compartí un post educativo del feed tapando una placa para generar curiosidad de entrar a leerlo.', slideHeadline: 'NUEVO *TIP* EN EL\nFEED PARA GUARDAR' }
    ],
    [
        { type: 'Truco Express', text: 'Recordatorio práctico: alejate 2 metros de tu dibujo (o achicá el zoom al 15%). Si la silueta y las luces se entienden de lejos, funciona.', slideHeadline: 'ALEJATE *2 METROS*\nDE TU OBRA PARA VER\nLA *COMPOSICIÓN*' },
        { type: 'Cultura / Referentes', text: 'Mostrá una viñeta o cuadro de un maestro clásico (Breccia, Moebius, Inoue, Miyazaki) destacando un solo detalle de su trazo.', slideHeadline: 'APRENDER MIRANDO\nA LOS *GRANDES*\n*MAESTROS*' },
        { type: 'Slider Interactivo', text: 'Barra deslizable (🔥): "¿Cuántas ganas de sentarte a crear tenés hoy?"', slideHeadline: '¿HOY SALE SESIÓN\nDE *DIBUJO* O\n*MODELADO*?' }
    ],
    [
        { type: 'Reto de 5 Minutos', text: 'Mini desafío del día: dibujá tu taza o mate en 3 minutos usando solamente líneas rectas (cero curvas) para entender sus planos.', slideHeadline: 'RETO *3 MINUTOS*:\nDIBUJÁ TU TAZA\nSOLO CON *RECTAS*' },
        { type: 'Error Común', text: 'Mini placa: "Si tu sombreado a lápiz queda manchado, apoyá un papelito limpio debajo de la palma de tu mano al dibujar".', slideHeadline: 'PONÉ UN *PAPEL*\nBAJO TU MANO PARA\nNO *MANCHAR* EL GRAFITO' },
        { type: 'Mesa de Trabajo', text: 'Foto real y sin filtro de materiales, lápices, pinceles o arcilla en uso hoy.', slideHeadline: 'HERRAMIENTAS EN\n*ACCIÓN* HOY' }
    ],
    [
        { type: 'Recomendación Finde', text: 'Recomendá un libro de arte, película animada o cómic para disfrutar e inspirarse el fin de semana.', slideHeadline: 'JOYITA VISUAL\nPARA MIRAR ESTE\n*FIN DE SEMANA*' },
        { type: 'Encuesta de Horario', text: '¿En qué momento del día sentís que te fluyen más las ideas? [ ☀️ A la mañana con mate/café | 🌙 De noche en silencio ]', slideHeadline: '¿ARTISTA DE\n*MAÑANA* O ARTISTA\n*NOCTURNO*?' }
    ],
    [
        { type: 'Mentalidad de Domingo', text: 'Reflexión corta sobre disfrutar el proceso sin exigir perfección en cada boceto.', slideHeadline: 'NO CADA DIBUJO\nTIENE QUE SER UNA\n*OBRA MAESTRA*' },
        { type: 'Buzón para la Semana', text: '"¿Sobre qué técnica o tema te gustaría que armemos una guía práctica esta semana?"', slideHeadline: '¿DE QUÉ *TÉCNICA*\nARMAMOS GUÍA\nESTA *SEMANA*?' }
    ]
];

const DAYS_NAMES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

// Generador determinístico variado según seed para que cada clic entregue una semana fresca
function seededShuffle(array, seed = 0) {
    const copy = [...array];
    let s = (seed + 1) * 16807;
    for (let i = copy.length - 1; i > 0; i--) {
        s = (s * 16807) % 2147483647;
        const j = s % (i + 1);
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
    }
    return copy;
}

function buildSmartBankWeek(focusText = '', seedOffset = 0, contentStyle = 'pure_value') {
    const focus = (focusText || '').toLowerCase().trim();
    const organicPosts = SMART_POST_POOL.filter(p => !p.isPromo);
    const promoPosts = SMART_POST_POOL.filter(p => p.isPromo);

    let shuffledOrganic = seededShuffle(organicPosts, seedOffset);

    // Si el usuario escribió un tema puntual, priorizar los posts que toquen ese tema arriba de todo
    if (focus) {
        shuffledOrganic.sort((a, b) => {
            const hayA = `${a.category} ${a.title} ${a.caption}`.toLowerCase();
            const hayB = `${b.category} ${b.title} ${b.caption}`.toLowerCase();
            const words = focus.split(/\s+/).filter(w => w.length > 2);
            const hitsA = words.reduce((acc, w) => acc + (hayA.includes(w) ? 1 : 0), 0);
            const hitsB = words.reduce((acc, w) => acc + (hayB.includes(w) ? 1 : 0), 0);
            return hitsB - hitsA;
        });
    }

    const selectedWeekPosts = shuffledOrganic.slice(0, 7);

    // Solo si eligió "balanced" (y no "pure_value"), incluimos 1 post sutil de comunidad/ecosistema el domingo
    if (contentStyle === 'balanced' && promoPosts.length > 0) {
        selectedWeekPosts[6] = promoPosts[seedOffset % promoPosts.length];
    }

    const days = DAYS_NAMES.map((dayName, idx) => {
        const post = selectedWeekPosts[idx % selectedWeekPosts.length];
        const stories = DAILY_STORIES_SETS[(idx + seedOffset) % DAILY_STORIES_SETS.length];

        return {
            day: dayName,
            strategyRole: post.isPromo ? 'Difusión Orgánica Suave' : '100% Valor Educativo / Guardable',
            post: {
                category: post.category,
                title: post.title,
                recommendedFormat: post.recommendedFormat || 'carousel',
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
        weekSummary: contentStyle === 'pure_value'
            ? `Semana 100% Valor Orgánico (sin venta directa): guías técnicas guardables, curiosidades, oficio y ejercicios prácticos${focusText ? ` priorizando "${focusText}"` : ''}.`
            : `Semana Equilibrada (6 días de valor técnico puro + 1 día de comunidad/recursos)${focusText ? ` con foco en "${focusText}"` : ''}.`,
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
        else if (lower.includes('flash-lite')) score += 45;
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

async function generateWithGemini(apiKey, focusText = '', contentStyle = 'pure_value') {
    const styleInstruction = contentStyle === 'pure_value'
        ? `REGLA EDITORIAL FUNDAMENTAL (100% VALOR ORGÁNICO - CERO VENTA):
- NO invites a inscribirse a talleres, NO vendas cursos, y NO menciones a Rooster en los titulares ni hagás autobombo.
- Todo el contenido de los 7 días debe ser INFORMACIÓN DE CALIDAD ORGÁNICA Y EDUCATIVA REAL que un amante del dibujo, manga, cómic, cerámica, animación o historia del arte quiera GUARDAR y COMPARTIR por su valor puro (ej: técnicas concretas de anatomía, luz y sombra, graduación de lápices, teoría del color, por qué se agrieta la cerámica o el punto cuero, narrativa de viñetas, curiosidades históricas de grandes maestros, ejercicios prácticos de observación, psicología del artista).`
        : `REGLA EDITORIAL (85% VALOR ORGÁNICO PURO / 15% COMUNIDAD):
- Los primeros 6 días deben ser 100% contenido educativo, técnico o cultural puro SIN vender ni invitar a sumarse a talleres (tips reales y profundos de dibujo, anatomía, color, manga, cerámica, animación, historia del arte).
- Recién 1 solo día de la semana puede invitar sutilmente a conocer los talleres de Rooster o la app RoosterDraw.`;

    const prompt = `Sos un divulgador experto de artes visuales, dibujo, historieta/manga, animación 2D y cerámica en Argentina (creando contenido para la cuenta de "Rooster Espacio de Arte").
${styleInstruction}

Estilo visual de las placas:
- Titulares claros, concretos y potentes en MAYÚSCULAS (fuente Bebas Neue).
- Resaltá entre 1 y 3 palabras clave por placa envolviéndolas entre asteriscos, ej: "EL *NEGRO PURO* ENSUCIA TUS *SOMBRAS*".
- En los carruseles educativos, enseñá pasos o verdades técnicas concretas y accionables (evitá frases vacías o genéricas).
- Tono argentino natural ("vos", "probá", "guardá", "fijate"), apasionado por el oficio artístico.

${focusText ? `TEMÁTICA ESPECÍFICA PEDIDA PARA ESTA SEMANA: "${focusText}"` : 'TEMÁTICA: Variedad rica entre técnicas de dibujo/anatomía, luz/color, narrativa manga/cómic, secretos de cerámica/oficio y cultura artística.'}

Devolvé ÚNICAMENTE un JSON válido con los 7 días (Lunes a Domingo):
{
  "weekSummary": "Resumen breve del enfoque educativo de la semana",
  "days": [
    {
      "day": "Lunes",
      "strategyRole": "Valor educativo guardable",
      "post": {
        "category": "ANATOMÍA | COLOR | CERÁMICA | ENTINTADO | HISTORIA DEL ARTE | ANIMACIÓN | MANGA",
        "title": "Título del tema",
        "recommendedFormat": "carousel",
        "theme": "classic",
        "slides": [
          {
            "badge": "ETIQUETA BREVE",
            "headline": "TITULAR EN MAYUSCULAS CON *PALABRAS* DESTACADAS",
            "subtext": "Explicación técnica concreta y útil (máx 125 caracteres)",
            "showLogo": true,
            "isOutro": false,
            "showSocialIcons": false
          }
        ],
        "caption": "Desarrollo orgánico de valor para el lector + pregunta abierta para generar conversación genuina en comentarios",
        "hashtags": "#Dibujo #Arte #TipsDeDibujo ..."
      },
      "stories": [
        {
          "type": "Trivia | Ejercicio 3 min | Curiosidad | Encuesta",
          "text": "Idea concreta de historia orgánica",
          "slideHeadline": "TITULAR CORTO CON *ASTERISCOS*"
        }
      ]
    }
  ]
}
Reglas: Exactamente 7 días. 3 stories por día. Para "carousel" usá 4 o 5 slides (último slide con "isOutro": true, "showSocialIcons": true, "showLogo": true invitando a guardar/compartir si les sirvió el dato). Si el post trata de Cerámica usá "theme": "ceramic", sino "classic".`;

    const modelsToTry = await resolveAvailableGeminiModels(apiKey);
    let primaryError = null;
    let lastError = null;

    for (const model of modelsToTry) {
        for (const configVariant of ['fast_json', 'plain_json', 'plain']) {
            try {
                const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
                const generationConfig = { temperature: 0.85 };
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
                    if (configVariant !== 'plain' && res.status === 400 && /thinking|mime|json|generationConfig|Unknown name/i.test(msg)) {
                        continue;
                    }
                    if (res.status !== 404 && !primaryError) {
                        primaryError = `${msg} (${model})`;
                    }
                    lastError = `${msg} (${model})`;
                    break;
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
                        weekSummary: parsed.weekSummary || `Planificación orgánica generada con Gemini IA (${model}).`,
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
        const { mode = 'smart_bank', focus = '', customApiKey = '', seed = 0, contentStyle = 'pure_value' } = body;

        if (mode === 'gemini') {
            const apiKey = (customApiKey || process.env.GEMINI_API_KEY || '').trim();
            if (!apiKey) {
                return NextResponse.json({
                    status: 'missing_key',
                    message: 'Para usar el modo Gemini IA, ingresá tu API Key gratuita de Google AI Studio (o configurá GEMINI_API_KEY en Vercel). También podés usar el "Banco Inteligente Propio" sin clave.'
                }, { status: 400 });
            }

            try {
                const plan = await generateWithGemini(apiKey, focus, contentStyle);
                return NextResponse.json({ status: 'success', plan });
            } catch (geminiErr) {
                return NextResponse.json({
                    status: 'error',
                    message: `Error de Gemini IA: ${geminiErr.message}`
                }, { status: 502 });
            }
        }

        const plan = buildSmartBankWeek(focus, Number(seed) || 0, contentStyle);
        return NextResponse.json({ status: 'success', plan });
    } catch (error) {
        console.error('Social planner error:', error);
        return NextResponse.json({ status: 'error', message: error.message }, { status: 500 });
    }
}
