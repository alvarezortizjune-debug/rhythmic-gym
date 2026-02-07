import { useState } from 'react';
import { useUser } from '../context/UserContext';
import { type Level, type Goal } from '../types';

const Onboarding = () => {
    const { setProfile, completeOnboarding } = useUser();
    const [step, setStep] = useState(0); // 0 = Welcome, 1 = Name, 2 = Age, 3 = Level, 4 = Goal
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        level: 'beginner' as Level,
        goal: 'general' as Goal
    });

    const nextStep = () => {
        if (step === 4) {
            setProfile({
                name: formData.name,
                age: parseInt(formData.age) || 0,
                level: formData.level,
                goal: formData.goal
            });
            completeOnboarding();
        } else {
            setStep(step + 1);
        }
    };

    // Dynamic background based on step
    const getBackground = () => {
        switch (step) {
            case 2: return 'url(/src/assets/images/bg_age.svg)';
            case 3: return 'url(/src/assets/images/bg_level.svg)';
            case 4: return 'url(/src/assets/images/bg_goal.svg)';
            default: return 'url(/src/assets/images/background.svg)';
        }
    };

    const renderStep = () => {
        switch (step) {
            case 0:
                return (
                    <div className="animate-fade-in flex-col" style={{ alignItems: 'center', textAlign: 'center', height: '100%', justifyContent: 'center', background: 'rgba(255,255,255,0.8)' }}>
                        <h1 className="text-gradient" style={{
                            fontSize: '2.5rem',
                            marginBottom: '10px',
                            background: 'linear-gradient(45deg, var(--color-primary), var(--color-warmup))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontWeight: 800
                        }}>
                            RHYTHMIC<br /><span style={{ fontSize: '1.5rem', fontWeight: 300, color: '#333' }}>APP</span>
                        </h1>

                        <div style={{
                            width: '100%',
                            maxWidth: '300px',
                            height: '350px',
                            margin: '20px 0',
                            backgroundImage: 'url(/src/assets/images/cover.svg)',
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center',
                            filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.1))'
                        }} />

                        <p style={{ marginBottom: '30px', padding: '0 20px', color: '#555' }}>
                            Tu entrenadora personal de gimnasia rítmica. Mejora tu técnica, flexibilidad y estilo.
                        </p>

                        <button
                            className="btn-primary"
                            onClick={nextStep}
                            style={{
                                background: 'var(--color-primary)',
                                color: '#fff',
                                padding: '16px 40px',
                                borderRadius: 'var(--radius-full)',
                                fontSize: '1.1rem',
                                fontWeight: 600,
                                boxShadow: 'var(--shadow-lg)'
                            }}
                        >
                            Empezar
                        </button>
                    </div>
                );
            default:
                return (
                    <div className="animate-fade-in flex-col" style={{
                        justifyContent: 'center',
                        height: '100%',
                        padding: '20px',
                        maxWidth: '500px',
                        margin: '0 auto',
                        width: '100%'
                    }}>
                        {/* Step Indicator */}
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
                            {[1, 2, 3, 4].map(s => (
                                <div key={s} style={{
                                    width: step === s ? '30px' : '10px',
                                    height: '6px',
                                    borderRadius: '4px',
                                    background: step === s ? 'var(--color-primary)' : 'rgba(0,0,0,0.2)',
                                    transition: 'all 0.3s'
                                }} />
                            ))}
                        </div>

                        <div style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(10px)',
                            padding: '40px 30px',
                            borderRadius: '24px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '25px',
                            border: '1px solid #fff'
                        }}>

                            {step === 1 && (
                                <>
                                    <div style={{ textAlign: 'center' }}>
                                        <span style={{ fontSize: '3rem' }}>👋</span>
                                        <h2 style={{ fontSize: '2rem', marginTop: '10px', color: '#000' }}>¡Hola!</h2>
                                        <p style={{ color: '#666' }}>Vamos a personalizar tu experiencia.</p>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <label style={{ fontWeight: 600, color: '#444', fontSize: '0.9rem' }}>TU NOMBRE</label>
                                        <input
                                            type="text"
                                            placeholder="Escribe tu nombre..."
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            style={{
                                                padding: '18px',
                                                borderRadius: '12px',
                                                border: '2px solid #eee',
                                                background: '#f8f9fa',
                                                color: '#000',
                                                fontSize: '1.2rem',
                                                outline: 'none',
                                                width: '100%'
                                            }}
                                            autoFocus
                                        />
                                    </div>

                                    <button
                                        onClick={nextStep}
                                        disabled={!formData.name}
                                        style={{
                                            padding: '18px',
                                            borderRadius: '12px',
                                            background: 'var(--color-primary)',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                            fontSize: '1.1rem',
                                            opacity: formData.name ? 1 : 0.5,
                                            transition: 'transform 0.2s',
                                            border: 'none',
                                            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                                        }}
                                    >
                                        Continuar
                                    </button>
                                </>
                            )}

                            {step === 2 && (
                                <>
                                    <div style={{ textAlign: 'center' }}>
                                        <span style={{ fontSize: '3rem' }}>🎂</span>
                                        <h2 style={{ fontSize: '2rem', marginTop: '10px', color: '#000' }}>Tu Edad</h2>
                                        <p style={{ color: '#666' }}>Para adaptar la intensidad de los ejercicios.</p>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <input
                                            type="number"
                                            placeholder="Ej: 14"
                                            value={formData.age}
                                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                            style={{
                                                padding: '18px',
                                                borderRadius: '12px',
                                                border: '2px solid #eee',
                                                background: '#f8f9fa',
                                                color: '#000',
                                                fontSize: '1.5rem',
                                                textAlign: 'center',
                                                outline: 'none',
                                                width: '100%'
                                            }}
                                            autoFocus
                                        />
                                    </div>

                                    <button
                                        onClick={nextStep}
                                        disabled={!formData.age}
                                        style={{
                                            padding: '18px',
                                            borderRadius: '12px',
                                            background: 'var(--color-primary)',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                            fontSize: '1.1rem',
                                            opacity: formData.age ? 1 : 0.5,
                                            border: 'none',
                                            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                                        }}
                                    >
                                        Continuar
                                    </button>
                                </>
                            )}

                            {step === 3 && (
                                <>
                                    <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                                        <span style={{ fontSize: '3rem' }}>🏆</span>
                                        <h2 style={{ fontSize: '1.8rem', marginTop: '10px', color: '#000' }}>Nivel Actual</h2>
                                    </div>
                                    <div className="flex-col" style={{ gap: '12px' }}>
                                        {[
                                            { id: 'beginner', label: 'Principiante', desc: 'Estoy empezando' },
                                            { id: 'intermediate', label: 'Intermedio', desc: 'Entreno regularmente' },
                                            { id: 'advanced', label: 'Avanzado', desc: 'Competición' }
                                        ].map((opt) => (
                                            <button
                                                key={opt.id}
                                                onClick={() => {
                                                    setFormData({ ...formData, level: opt.id as Level });
                                                }}
                                                style={{
                                                    padding: '18px 20px',
                                                    borderRadius: '16px',
                                                    border: formData.level === opt.id ? '2px solid var(--color-primary)' : '1px solid #f1f3f5',
                                                    background: formData.level === opt.id ? 'rgba(250, 176, 5, 0.08)' : '#fff',
                                                    textAlign: 'left',
                                                    transition: 'all 0.2s',
                                                    boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
                                                }}
                                            >
                                                <div style={{ color: '#000', fontWeight: '700', fontSize: '1.1rem' }}>{opt.label}</div>
                                                <div style={{ color: '#868e96', fontSize: '0.9rem', marginTop: '2px' }}>{opt.desc}</div>
                                            </button>
                                        ))}
                                    </div>
                                    <button
                                        onClick={nextStep}
                                        style={{
                                            marginTop: '10px',
                                            padding: '18px',
                                            borderRadius: '12px',
                                            background: 'var(--color-primary)',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                            fontSize: '1.1rem',
                                            border: 'none'
                                        }}
                                    >
                                        Continuar
                                    </button>
                                </>
                            )}

                            {step === 4 && (
                                <>
                                    <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                                        <span style={{ fontSize: '3rem' }}>🎯</span>
                                        <h2 style={{ fontSize: '1.8rem', marginTop: '10px', color: '#000' }}>Objetivo</h2>
                                    </div>
                                    <div className="flex-col" style={{ gap: '12px' }}>
                                        {[
                                            { id: 'flexibility', label: '🤸‍♀️ Mejorar Flexibilidad' },
                                            { id: 'technique', label: '✨ Perfeccionar Técnica' },
                                            { id: 'strength', label: '💪 Ganar Fuerza' },
                                            { id: 'general', label: '🏃‍♀️ Estar en forma' }
                                        ].map((opt) => (
                                            <button
                                                key={opt.id}
                                                onClick={() => setFormData({ ...formData, goal: opt.id as Goal })}
                                                style={{
                                                    padding: '18px 20px',
                                                    borderRadius: '16px',
                                                    border: formData.goal === opt.id ? '2px solid var(--color-primary)' : '1px solid #f1f3f5',
                                                    background: formData.goal === opt.id ? 'rgba(250, 176, 5, 0.08)' : '#fff',
                                                    color: '#000',
                                                    textAlign: 'left',
                                                    fontWeight: '600',
                                                    fontSize: '1.05rem',
                                                    boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
                                                }}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                    <button
                                        onClick={nextStep}
                                        style={{
                                            marginTop: '15px',
                                            padding: '18px',
                                            borderRadius: '12px',
                                            background: 'linear-gradient(45deg, var(--color-primary), var(--color-warmup))',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                            fontSize: '1.1rem',
                                            boxShadow: '0 6px 15px rgba(250, 176, 5, 0.3)',
                                            border: 'none',
                                            animation: 'pulse 2s infinite'
                                        }}
                                    >
                                        ¡Comenzar Entrenamiento!
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="container" style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            background: getBackground(),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'background 0.5s ease'
        }}>
            {renderStep()}
        </div>
    );
};

export default Onboarding;
