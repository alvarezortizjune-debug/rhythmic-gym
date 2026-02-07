import type { Exercise } from '../types';

export const exercises: Exercise[] = [
    // --- Calentamiento General (Movilidad y Flexibilidad) ---
    {
        id: 'warmup_articular_1',
        title: 'Movilidad Articular Completa',
        description: 'Rotaciones de tobillos, rodillas, caderas, hombros y cuello. 8 repeticiones por lado.',
        category: 'warmup_general',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['movilidad', 'full-body'],
        durationSeconds: 300
    },
    {
        id: 'warmup_flex_isquios',
        title: 'Estiramiento de Isquiotibiales',
        description: 'Sentada, piernas estiradas y juntas. Intenta llegar a los pies manteniendo la espalda recta.',
        category: 'warmup_general',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['flexibilidad', 'piernas', 'isquios']
    },
    {
        id: 'warmup_flex_psoas',
        title: 'Estiramiento de Psoas (Lunge)',
        description: 'Zancada profunda, bajando la cadera hacia el suelo. Mantén la rodilla de atrás estirada o apoyada.',
        category: 'warmup_general',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['flexibilidad', 'cadera', 'psoas']
    },
    {
        id: 'warmup_flex_spagat',
        title: 'Spagat (Front Split)',
        description: 'Intenta bajar al máximo en spagat de derecha e izquierda. Usa bloques si es necesario.',
        category: 'warmup_general',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['flexibilidad', 'piernas', 'spagat']
    },
    {
        id: 'warmup_flex_back',
        title: 'Cobra y Arco',
        description: 'Tumbada boca abajo, sube el tronco (cobra). Si puedes, dobla rodillas y busca tocar la cabeza (arco).',
        category: 'warmup_general',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['flexibilidad', 'espalda']
    },

    // --- NUEVOS: Técnica Específica (Ondas, Pre-acrobacias) ---
    {
        id: 'tech_body_wave_front',
        title: 'Ola Corporal Frontal',
        description: 'Ondulación completa del cuerpo iniciando en rodillas, pasando por cadera, pecho y cabeza. Fluidez total.',
        category: 'difficulty',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['tecnica', 'ondas', 'corporal'],
        progressionIds: ['warmup_articular_1', 'warmup_flex_back']
    },
    {
        id: 'tech_body_wave_side',
        title: 'Ola Lateral',
        description: 'Movimiento ondulatorio lateral de columna, disociando cadera y hombros.',
        category: 'difficulty',
        levelRequeriment: ['intermediate', 'advanced'],
        tags: ['tecnica', 'ondas', 'corporal']
    },
    {
        id: 'tech_roll_floor',
        title: 'Rodamientos en suelo',
        description: 'Rodamientos logitudinales y transversales manteniendo postura y puntas estiradas.',
        category: 'difficulty',
        levelRequeriment: ['beginner', 'intermediate'],
        tags: ['tecnica', 'acrobacia', 'suelo']
    },
    {
        id: 'tech_walkover_back',
        title: 'Remontado Atrás (Souplesse)',
        description: 'Pasaje de pie a arco atrás y vuelta a pie (o rodillas). Requiere mucha flexibilidad de espalda.',
        category: 'difficulty',
        levelRequeriment: ['advanced'],
        tags: ['tecnica', 'flexibilidad', 'acrobacia'],
        progressionIds: ['warmup_flex_back']
    },

    // --- NUEVOS: Fuerza y Preparación Física (Objetivo Fuerza) ---
    {
        id: 'str_plank_series',
        title: 'Serie de Planchas',
        description: 'Plancha frontal (1min), laterales (30s) y dorsal. Mantener cuerpo bloqueado.',
        category: 'strength',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['fuerza', 'core', 'fisico']
    },
    {
        id: 'str_leg_lifts',
        title: 'Lanzamientos con Lastres',
        description: 'Lanzamientos de pierna rápidos y fuertes. Usar lastres si es nivel avanzado.',
        category: 'strength',
        levelRequeriment: ['intermediate', 'advanced'],
        tags: ['fuerza', 'piernas', 'potencia']
    },
    {
        id: 'str_v_ups',
        title: 'Abdominales en V (Navajas)',
        description: 'Subida explosiva de tronco y piernas juntas a tocarse arriba.',
        category: 'strength',
        levelRequeriment: ['intermediate', 'advanced'],
        tags: ['fuerza', 'abdominales', 'fisico']
    },
    {
        id: 'str_squat_jumps',
        title: 'Sentadillas con Salto',
        description: 'Sentadilla profunda y salto explosivo estirando puntas en el aire.',
        category: 'strength',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['fuerza', 'piernas', 'potencia', 'cardio']
    },

    // --- NUEVOS: Forma y Cardio (Objetivo General) ---
    {
        id: 'fit_rope_cardio',
        title: 'Cardio Intenso con Cuerda',
        description: '3 minutos de saltos dobles y cruzados sin parar.',
        category: 'apparatus', // Can be used as cardio tool
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['cardio', 'resistencia', 'cuerda', 'general']
    },
    {
        id: 'fit_burpees',
        title: 'Burpees Gimnásticos',
        description: 'Burpee tradicional pero buscando extensión completa y salto con puntas estiradas.',
        category: 'strength',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['cardio', 'full-body', 'general']
    },
    {
        id: 'fit_high_knees',
        title: 'Skipping Alto en el sitio',
        description: 'Rodillas al pecho con ritmo alto. Brazos activos.',
        category: 'strength',
        levelRequeriment: ['beginner', 'intermediate'],
        tags: ['cardio', 'resistencia', 'general']
    },

    // --- Progresiones Existentes ---
    {
        id: 'prog_battement',
        title: 'Battements (Lanzamientos)',
        description: 'Lanzamientos de pierna rápidos y controlados. Frontal, lateral y atrás.',
        category: 'strength',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['fuerza', 'piernas', 'tecnica']
    },
    {
        id: 'prog_releves',
        title: 'Relevés en barra/silla',
        description: 'Subir y bajar talones con rodillas estiradas para fortalecer tobillos.',
        category: 'strength',
        levelRequeriment: ['beginner', 'intermediate'],
        tags: ['fuerza', 'tobillos', 'tecnica']
    },
    {
        id: 'prog_back_strength',
        title: 'Dorsales en suelo',
        description: 'Elevaciones de tronco y piernas simultáneas (barquitos) para fortalecer lumbares.',
        category: 'strength',
        levelRequeriment: ['beginner', 'intermediate'],
        tags: ['fuerza', 'espalda', 'fisico']
    },

    // --- Dificultades Corporales (Actualizadas con lógica anterior) ---
    {
        id: 'diff_leap_split',
        title: 'Salto Zancada (Grand Jeté)',
        description: 'Salto con apertura de piernas de 180º en el aire. Despega con una pierna y aterriza con la otra.',
        category: 'difficulty',
        levelRequeriment: ['intermediate', 'advanced'],
        tags: ['salto', 'piernas', 'potencia', 'tecnica'],
        progressionIds: ['warmup_flex_spagat', 'warmup_flex_psoas', 'prog_battement'],
        imageUrl: '/src/assets/images/leap.svg'
    },
    {
        id: 'diff_pivot_passe',
        title: 'Giro en Passé',
        description: 'Giro sobre una pierna en relevé, con la otra pierna flexionada en posición de passé (rodilla alta).',
        category: 'difficulty',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['giro', 'equilibrio', 'tecnica'],
        progressionIds: ['prog_releves', 'warmup_articular_1']
    },
    {
        id: 'diff_balance_penche',
        title: 'Equilibrio Penché',
        description: 'Equilibrio sobre una pierna, inclinando el tronco hacia adelante mientras la pierna libre sube por detrás (o split vertical).',
        category: 'difficulty',
        levelRequeriment: ['advanced'],
        tags: ['equilibrio', 'flexibilidad', 'tecnica'],
        progressionIds: ['warmup_flex_spagat', 'warmup_flex_back', 'prog_back_strength']
    },
    {
        id: 'diff_balance_back_catch',
        title: 'Cogida de Pierna Atrás',
        description: 'Equilibrio sujetando la pierna libre por detrás con una o dos manos, buscando la extensión o el anillo.',
        category: 'difficulty',
        levelRequeriment: ['intermediate', 'advanced'],
        tags: ['equilibrio', 'flexibilidad', 'espalda', 'tecnica'],
        progressionIds: ['warmup_flex_back', 'warmup_flex_psoas']
    },
    {
        id: 'diff_balance_front',
        title: 'Equilibrio Adelante',
        description: 'Elevar la pierna extendida al frente, manteniéndola por encima de la horizontal sin ayuda de las manos.',
        category: 'difficulty',
        levelRequeriment: ['beginner', 'intermediate'],
        tags: ['equilibrio', 'fuerza', 'tecnica'],
        progressionIds: ['prog_battement', 'warmup_flex_isquios']
    },

    // --- Aparatos ---
    {
        id: 'app_rope_jumps',
        title: 'Saltos con Cuerda',
        description: 'Series de saltos básicos, dobles y cruzados.',
        category: 'apparatus',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['cuerda', 'coordinacion'],
        imageUrl: '/src/assets/images/rope.svg'
    },
    {
        id: 'app_hoop_rotations',
        title: 'Aro: Rotaciones en la mano',
        description: 'Rotaciones del aro en la mano abierta y cerrada, en plano frontal y lateral.',
        category: 'apparatus',
        levelRequeriment: ['beginner', 'intermediate'],
        tags: ['aro', 'manejo', 'tecnica'],
        imageUrl: '/src/assets/images/hoop.svg'
    },
    {
        id: 'app_ball_bouncing',
        title: 'Pelota: Botes Activos',
        description: 'Series de botes en diferentes ritmos, con una mano y recuperando.',
        category: 'apparatus',
        levelRequeriment: ['beginner'],
        tags: ['pelota', 'bote', 'tecnica'],
        imageUrl: '/src/assets/images/ball.svg'
    },
    {
        id: 'app_clubs_mills',
        title: 'Mazas: Molinos',
        description: 'Molinos básicos de 2 y 3 tiempos por delante y por detrás.',
        category: 'apparatus',
        levelRequeriment: ['intermediate', 'advanced'],
        tags: ['mazas', 'coordinacion', 'tecnica'],
        imageUrl: '/src/assets/images/clubs.svg'
    },
    {
        id: 'app_ribbon_spirals',
        title: 'Cinta: Espirales y Serpentinas',
        description: 'Dibujo de espirales continuas manteniendo el dibujo en el aire sin que toque el suelo.',
        category: 'apparatus',
        levelRequeriment: ['beginner', 'intermediate', 'advanced'],
        tags: ['cinta', 'brazos', 'tecnica'],
        imageUrl: '/src/assets/images/ribbon.svg'
    }
];
