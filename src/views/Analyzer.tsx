import { useState } from 'react';

const Analyzer = () => {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<string | null>(null);
    const [selectedType, setSelectedType] = useState<string>('leap');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setResult(null);
        }
    };

    const analyze = () => {
        if (!file) return;
        setAnalyzing(true);
        setResult(null);

        // Simulate AI processing
        setTimeout(() => {
            setAnalyzing(false);

            // Generate context-aware feedback based on selection
            let feedback = '';
            switch (selectedType) {
                case 'leap':
                    feedback = 'Hemos detectado que en el "Salto Zancada" la pierna de atrás podría estar más extendida (faltan 15º). ¡Buen despegue y altura!';
                    break;
                case 'pivot':
                    feedback = 'En el "Giro" mantienes bien el eje, pero el talón de base baja ligeramente al final de la rotación. Intenta mantener el relevé alto toda la vuelta.';
                    break;
                case 'balance_penche':
                    feedback = 'Tu "Equilibrio Penché" tiene buena forma. Intenta abrir más el pecho y que la pierna de base esté totalmente estirada para ganar estabilidad.';
                    break;
                case 'balance_generic':
                    feedback = 'Buena posición de "Equilibrio". Recuerda fijar la mirada en un punto fijo y apretar el abdomen para no perder el centro.';
                    break;
                case 'apparatus':
                    feedback = 'Buen manejo del aparato. Intenta extender más el codo en el lanzamiento para ganar precisión en la recepción.';
                    break;
                default:
                    feedback = 'Buen intento. Sigue practicando la alineación corporal.';
            }

            setResult(feedback);
        }, 2500);
    };

    return (
        <div className="animate-fade-in flex-col" style={{ gap: '20px' }}>
            <div style={{ padding: '0 0 10px 0' }}>
                <h2 style={{ color: 'var(--color-primary)' }}>Analizador de Técnica</h2>
                <p className="text-muted">Sube un vídeo o foto de tu técnica para recibir correcciones.</p>
            </div>

            <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#444' }}>
                    ¿Qué dificultad vas a analizar?
                </label>
                <select
                    value={selectedType}
                    onChange={(e) => { setSelectedType(e.target.value); setResult(null); }}
                    style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '8px',
                        border: '1px solid #ccc',
                        background: '#f8f9fa',
                        fontSize: '1rem',
                        marginBottom: '20px'
                    }}
                >
                    <option value="leap">Salto (Zancada/Jeté)</option>
                    <option value="balance_penche">Equilibrio Penché</option>
                    <option value="balance_generic">Equilibrio (Passe/Arabesque)</option>
                    <option value="pivot">Giro / Pirueta</option>
                    <option value="apparatus">Manejo de Aparato</option>
                </select>

                <div style={{
                    border: '2px dashed var(--color-border)',
                    padding: '30px',
                    borderRadius: 'var(--radius-lg)',
                    textAlign: 'center',
                    background: '#fafafa',
                    position: 'relative'
                }}>
                    {!preview ? (
                        <>
                            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📤</div>
                            <label htmlFor="file-upload" className="btn-primary" style={{ cursor: 'pointer', display: 'inline-block', padding: '10px 24px' }}>
                                Subir Archivo
                            </label>
                            <input
                                id="file-upload"
                                type="file"
                                accept="image/*,video/*"
                                onChange={handleFileChange}
                                style={{ display: 'none' }}
                            />
                            <p className="text-muted" style={{ marginTop: '10px', fontSize: '0.9rem' }}>Fotos o vídeos cortos</p>
                        </>
                    ) : (
                        <div className="flex-col" style={{ gap: '20px' }}>
                            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-md)', maxHeight: '400px' }}>
                                {file?.type.startsWith('video') ? (
                                    <video src={preview} controls style={{ width: '100%', display: 'block' }} />
                                ) : (
                                    <img src={preview} alt="Upload preview" style={{ width: '100%', objectFit: 'contain', display: 'block' }} />
                                )}
                                <button
                                    onClick={() => { setFile(null); setPreview(null); setResult(null); }}
                                    style={{
                                        position: 'absolute',
                                        top: '10px',
                                        right: '10px',
                                        background: 'rgba(0,0,0,0.6)',
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: '50%',
                                        width: '30px',
                                        height: '30px',
                                        cursor: 'pointer'
                                    }}
                                >✕</button>
                            </div>

                            {!result && !analyzing && (
                                <button
                                    className="btn-primary"
                                    onClick={analyze}
                                    style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}
                                >
                                    ✨ Analizar {selectedType === 'leap' ? 'Salto' : selectedType.includes('balance') ? 'Equilibrio' : 'Giro'}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {analyzing && (
                <div className="text-center animate-fade-in" style={{ padding: '20px' }}>
                    <div className="spinner" style={{
                        width: '40px',
                        height: '40px',
                        border: '4px solid #f3f3f3',
                        borderTop: '4px solid var(--color-primary)',
                        borderRadius: '50%',
                        margin: '0 auto 15px',
                        animation: 'spin 1s linear infinite'
                    }} />
                    <p style={{ color: '#666', fontWeight: 500 }}>Analizando ángulos y postura...</p>
                </div>
            )}

            {result && (
                <div className="animate-fade-in" style={{
                    background: '#fff',
                    borderLeft: '5px solid var(--color-analyzer)',
                    padding: '20px',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                }}>
                    <h3 style={{ color: 'var(--color-analyzer)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>✅</span> Análisis Completado
                    </h3>
                    <p style={{ lineHeight: '1.6', color: '#333' }}>{result}</p>
                    <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #eee' }}>
                        <button className="text-muted" style={{ background: 'none', border: 'none', fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline' }}>
                            Ver ejercicios recomendados para mejorar
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default Analyzer;
