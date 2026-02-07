import { useState, useEffect } from 'react';
import { exercises } from '../data/exercises';
import { getExercisesByIds } from '../utils/recommendations';
import ExerciseCard from '../components/ExerciseCard';
import type { Exercise } from '../types';

const DifficultiesView = () => {
    const [difficulties, setDifficulties] = useState<Exercise[]>([]);
    const [selectedDifficulty, setSelectedDifficulty] = useState<Exercise | null>(null);
    const [progressions, setProgressions] = useState<Exercise[]>([]);

    useEffect(() => {
        setDifficulties(exercises.filter(ex => ex.category === 'difficulty'));
    }, []);

    useEffect(() => {
        if (selectedDifficulty && selectedDifficulty.progressionIds) {
            setProgressions(getExercisesByIds(selectedDifficulty.progressionIds));
        } else {
            setProgressions([]);
        }
    }, [selectedDifficulty]);

    if (selectedDifficulty) {
        return (
            <div className="animate-fade-in flex-col" style={{ gap: 'var(--spacing-md)' }}>
                <button
                    onClick={() => setSelectedDifficulty(null)}
                    style={{
                        alignSelf: 'flex-start',
                        background: 'transparent',
                        color: 'var(--color-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '10px 0'
                    }}
                >
                    ← Volver a Dificultades
                </button>

                <h2 style={{ fontSize: '1.4rem' }}>{selectedDifficulty.title}</h2>
                <ExerciseCard exercise={selectedDifficulty} />

                {progressions.length > 0 && (
                    <div style={{ marginTop: '20px' }}>
                        <h3 style={{ color: 'var(--color-accent)', marginBottom: '15px' }}>Progresiones para mejorar</h3>
                        <div style={{ marginLeft: '10px', borderLeft: '2px solid var(--color-border)', paddingLeft: '15px' }}>
                            {progressions.map(ex => (
                                <ExerciseCard key={ex.id} exercise={ex} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="animate-fade-in flex-col" style={{ gap: 'var(--spacing-md)' }}>
            <div style={{ padding: 'var(--spacing-md) 0' }}>
                <h2 style={{ color: 'var(--color-primary)' }}>Dificultades Corporales</h2>
                <p className="text-muted">Selecciona una dificultad para ver sus ejercicios de mejora.</p>
            </div>

            {difficulties.map(ex => (
                <ExerciseCard
                    key={ex.id}
                    exercise={ex}
                    onClick={() => setSelectedDifficulty(ex)}
                />
            ))}
        </div>
    );
};

export default DifficultiesView;
