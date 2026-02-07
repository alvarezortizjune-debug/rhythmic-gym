import type { Exercise } from '../types';

interface ExerciseCardProps {
    exercise: Exercise;
    onClick?: () => void;
}

const ExerciseCard = ({ exercise, onClick }: ExerciseCardProps) => {
    // Determine gradient based on category
    let gradient = 'linear-gradient(135deg, #abb5be 0%, #868e96 100%)'; // Neutral
    if (exercise.category.includes('warmup')) gradient = 'linear-gradient(135deg, #ffc078 0%, #e67700 100%)'; // Orange - Intense
    if (exercise.category === 'difficulty') gradient = 'linear-gradient(135deg, #74c0fc 0%, #1c7ed6 100%)'; // Blue - Technical
    if (exercise.category === 'apparatus') gradient = 'linear-gradient(135deg, #da77f2 0%, #be4bdb 100%)'; // Grape - Artistic

    return (
        <div
            className="card animate-fade-in"
            onClick={onClick}
            style={{
                marginBottom: 'var(--spacing-md)',
                cursor: onClick ? 'pointer' : 'default',
                overflow: 'hidden',
                border: 'none',
                boxShadow: 'var(--shadow-md)',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-md)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                position: 'relative'
            }}
            onMouseEnter={(e) => {
                if (onClick) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                }
            }}
            onMouseLeave={(e) => {
                if (onClick) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }
            }}
        >
            {/* Image / Placeholder Area */}
            <div style={{
                height: '110px',
                background: gradient,
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Abstract Geometric Pattern Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 20%), radial-gradient(circle at 90% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 20%)',
                    opacity: 0.6
                }} />

                {/* Diagonal Line Design */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '50%',
                    height: '100%',
                    background: 'linear-gradient(to top left, rgba(0,0,0,0.1) 50%, transparent 50.5%)',
                }} />

                {exercise.imageUrl ? (
                    <img src={exercise.imageUrl} alt={exercise.title} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 2 }} />
                ) : (
                    // Serious "Category" Watermark text instead of emojis
                    <div style={{
                        position: 'absolute',
                        right: '15px',
                        bottom: '5px',
                        fontSize: '3rem',
                        fontWeight: 900,
                        color: 'rgba(255,255,255,0.15)',
                        lineHeight: 1,
                        fontStyle: 'italic',
                        pointerEvents: 'none',
                        userSelect: 'none',
                        fontFamily: 'system-ui'
                    }}>
                        {exercise.category === 'apparatus' ? 'APP' :
                            exercise.category === 'difficulty' ? 'DIFF' : 'WARM'}
                    </div>
                )}

                <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    background: 'rgba(255,255,255,0.95)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: '#212529',
                    letterSpacing: '0.5px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    zIndex: 3
                }}>
                    {exercise.tags[0]?.toUpperCase() || 'GENERAL'}
                </div>
            </div>

            <div style={{ padding: 'var(--spacing-md)' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px', color: 'var(--color-text)', letterSpacing: '-0.3px' }}>{exercise.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', lineHeight: '1.5' }}>
                    {exercise.description}
                </p>
            </div>
        </div>
    );
};

export default ExerciseCard;
