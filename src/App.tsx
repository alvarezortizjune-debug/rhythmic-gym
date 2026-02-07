import { UserProvider, useUser } from './context/UserContext';
import Onboarding from './views/Onboarding';
import WarmupView from './views/WarmupView';
import DifficultiesView from './views/DifficultiesView';
import ApparatusView from './views/ApparatusView';
import Analyzer from './views/Analyzer';
import Layout from './components/Layout';

const MainApp = () => {
  const { hasCompletedOnboarding, profile } = useUser();

  if (!hasCompletedOnboarding) {
    // Force light background for onboarding to ensure contrast with new design
    document.body.style.backgroundColor = '#f8f9fa';
    document.body.style.color = '#333';
    return <Onboarding />;
  }

  // Reset clean styles for app
  document.body.style.backgroundColor = '#e9ecef';

  const getWarmupTitle = () => {
    if (profile?.goal === 'strength') return 'Preparación Física';
    if (profile?.goal === 'general') return 'Cardio y Resistencia';
    return 'Calentamiento';
  };

  const getWarmupDesc = () => {
    if (profile?.goal === 'strength') return 'Ejercicios de fuerza y potencia para mejorar tu físico.';
    if (profile?.goal === 'general') return 'Activa tu cuerpo con ejercicios aeróbicos.';
    return 'Preparación física y flexibilidad.';
  };

  return (
    <Layout>
      {(activeTab) => (
        <div className="container" style={{ paddingTop: '20px' }}>
          {activeTab !== 'analyzer' && (
            <header style={{
              padding: '30px 24px',
              borderRadius: 'var(--radius-lg)',
              marginBottom: '24px',
              background: 'var(--theme-color, #333)',
              color: '#fff',
              boxShadow: 'var(--shadow-lg)',
              transition: 'background-color 0.4s ease',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Decorative Circle */}
              <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '100px',
                height: '100px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
              }} />

              <h1 className="text-center" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.5px' }}>
                {activeTab === 'warmup' && getWarmupTitle()}
                {activeTab === 'difficulties' && 'Técnica'}
                {activeTab === 'apparatus' && 'Aparatos'}
              </h1>
              <p className="text-center" style={{ opacity: 0.95, fontSize: '0.95rem', fontWeight: 500 }}>
                {activeTab === 'warmup' && getWarmupDesc()}
                {activeTab === 'difficulties' && 'Maestría corporal y progresiones.'}
                {activeTab === 'apparatus' && 'Manejo de APARATOS.'}
              </p>
            </header>
          )}

          {activeTab === 'warmup' && <WarmupView />}
          {activeTab === 'difficulties' && <DifficultiesView />}
          {activeTab === 'apparatus' && <ApparatusView />}
          {activeTab === 'analyzer' && <Analyzer />}
        </div>
      )}
    </Layout>
  );
};

function App() {
  return (
    <UserProvider>
      <MainApp />
    </UserProvider>
  );
}

export default App;
