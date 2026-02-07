import type { Exercise, UserProfile, DayPlan } from '../types';
import { exercises } from '../data/exercises';

export const generateDailyPlan = (profile: UserProfile): DayPlan => {
    // Filter appropriate exercises based on level
    const availableExercises = exercises.filter(
        (ex) => ex.levelRequeriment.includes(profile.level)
    );

    let warmups: Exercise[] = [];

    // CUSTOM WARMUP LOGIC BASED ON GOAL
    if (profile.goal === 'strength') {
        // Goal: Strength -> Warmup = Physical Prep
        warmups = availableExercises.filter(e =>
            e.category === 'strength' || e.tags.includes('fuerza') || e.tags.includes('potencia')
        );
    } else if (profile.goal === 'general') {
        // Goal: General Fitness -> Warmup = Cardio
        warmups = availableExercises.filter(e =>
            e.tags.includes('cardio') || e.tags.includes('resistencia')
        );
    } else {
        // Goal: Flexibility OR Technique -> Warmup = Standard Elasticity/Mobility
        warmups = availableExercises.filter(ex => ex.category === 'warmup_general');
    }

    // Default main exercises (Technique/Difficulties focus)
    // The user said "Technique part stays the same", so we revert to selecting difficulties + apparatus
    const difficulties = availableExercises.filter((ex) => ex.category === 'difficulty');
    const apparatus = availableExercises.filter((ex) => ex.category === 'apparatus');

    let mainExercises = [...difficulties];

    // If specific technique goal, maybe prioritize specific difficulties (optional, but user said "stays same", so generic difficulties is safe)
    if (profile.goal === 'technique') {
        const techDifficulties = difficulties.filter(d => d.tags.includes('tecnica') || d.tags.includes('ondas'));
        if (techDifficulties.length > 0) mainExercises = techDifficulties;
    }

    // If mainExercises is empty or too small, fill with generic difficulties
    if (mainExercises.length < 3) {
        mainExercises = [...mainExercises, ...difficulties];
    }

    // Add 1 random apparatus exercise for fun
    if (apparatus.length > 0) {
        const randomApp = apparatus[Math.floor(Math.random() * apparatus.length)];
        // Check duplication
        if (!mainExercises.find(e => e.id === randomApp.id)) {
            mainExercises.push(randomApp);
        }
    }

    // Limit to reasonable number
    mainExercises = [...new Set(mainExercises)].sort(() => 0.5 - Math.random()).slice(0, 5);

    return {
        dayName: getDayNameByGoal(profile.goal),
        warmupIds: warmups.map(e => e.id),
        mainExerciesIds: mainExercises.map(e => e.id),
        cooldownIds: []
    };
};

const getDayNameByGoal = (goal: string) => {
    switch (goal) {
        case 'flexibility': return 'Día de Flexibilidad Extrema';
        case 'technique': return 'Clase de Técnica y Perfección';
        case 'strength': return 'Preparación Física Dura';
        case 'general': return 'Cardio y Resistencia Rítmica';
        default: return 'Entrenamiento Diario';
    }
};

export const getExercisesByIds = (ids: string[]): Exercise[] => {
    return exercises.filter(ex => ids.includes(ex.id));
};
