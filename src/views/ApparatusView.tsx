import { useState, useEffect } from 'react';
import { exercises } from '../data/exercises';
import ExerciseCard from '../components/ExerciseCard';
import type { Exercise } from '../types';

const ApparatusView = () => {
    const [apparatusExercises, setApparatusExercises] = useState<Exercise[]>([]);
    const [filter, setFilter] = useState<string>('all');

    useEffect(() => {
        const allApparatus = exercises.filter(ex => ex.category === 'apparatus');
        if (filter === 'all') {
            setApparatusExercises(allApparatus);
        } else {
            setApparatusExercises(allApparatus.filter(ex => ex.tags.includes(filter)));
        }
    }, [filter]);

    const filters = [
        { id: 'all', label: 'Todos' },
        { id: 'cuerda', label: 'Cuerda' },
        { id: 'aro', label: 'Aro' },
        { id: 'pelota', label: 'Pelota' },
        { id: 'mazas', label: 'Mazas' },
        { id: 'cinta', label: 'Cinta' },
    ];

    return (
        <div className="animate-fade-in flex-col" style={{ gap: 'var(--spacing-md)' }}>
            <div style={{ padding: 'var(--spacing-md) 0' }}>
                <h2 style={{ color: 'var(--color-primary)' }}>Aparatos</h2>
                <p className="text-muted">Práctica técnica específica por aparatos.</p>
            </div>

            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px' }}>
                {filters.map(f => (
                    <button
                        key={f.id}
                        onClick={() => setFilter(f.id)}
                        style={{
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-full)',
                            background: filter === f.id ? 'var(--color-primary)' : 'var(--color-surface)',
                            color: filter === f.id ? '#000' : 'var(--color-text)',
                            border: '1px solid var(--color-border)',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {apparatusExercises.length > 0 ? (
                apparatusExercises.map(ex => (
                    <ExerciseCard key={ex.id} exercise={ex} />
                ))
            ) : (
                <p className="text-center text-muted" style={{ padding: '40px' }}>No hay ejercicios disponibles para este filtro aún.</p>
            )}
        </div>
    );
};

export default ApparatusView;
