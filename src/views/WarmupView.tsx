import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { exercises } from '../data/exercises';
import ExerciseCard from '../components/ExerciseCard';
import type { Exercise } from '../types';

const WarmupView = () => {
    const { profile } = useUser();
    const [warmups, setWarmups] = useState<Exercise[]>([]);

    useEffect(() => {
        // Dynamic warmup based on goal
        let filteredWarmups: Exercise[] = [];

        if (profile?.goal === 'strength') {
            filteredWarmups = exercises.filter(e => e.category === 'strength' || e.tags.includes('fuerza'));
        } else if (profile?.goal === 'general') {
            filteredWarmups = exercises.filter(e => e.tags.includes('cardio') || e.tags.includes('resistencia'));
        } else {
            // Default Flexibility/Technique uses standard warmup
            filteredWarmups = exercises.filter(ex => ex.category === 'warmup_general' || ex.category === 'warmup_specific');
        }

        setWarmups(filteredWarmups);
    }, [profile]);



    return (
        <div className="animate-fade-in flex-col" style={{ gap: 'var(--spacing-md)' }}>
            {/* Header handled in App.tsx */}

            {warmups.map(ex => (
                <ExerciseCard key={ex.id} exercise={ex} />
            ))}
        </div>
    );
};

export default WarmupView;
