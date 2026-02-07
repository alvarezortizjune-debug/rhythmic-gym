import { useState, type ReactNode } from 'react';

type Tab = 'warmup' | 'difficulties' | 'apparatus' | 'analyzer';

interface LayoutProps {
    children: (activeTab: Tab) => ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    const [activeTab, setActiveTab] = useState<Tab>('warmup');

    // Map tabs to theme classes
    const themeClass = {
        warmup: 'theme-warmup',
        difficulties: 'theme-difficulties',
        apparatus: 'theme-apparatus',
        analyzer: 'theme-analyzer'
    }[activeTab];

    return (
        <div className={themeClass} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', transition: 'background-color 0.3s' }}>
            <main style={{ flex: 1, paddingBottom: '90px' }}>
                {children(activeTab)}
            </main>

            {/* Bottom Navigation */}
            <nav style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                height: '74px',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderTop: '1px solid var(--color-border)',
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                zIndex: 100,
                maxWidth: '600px',
                margin: '0 auto',
                padding: '0 8px',
                boxShadow: '0 -4px 20px rgba(0,0,0,0.04)'
            }}>
                <NavButton
                    active={activeTab === 'warmup'}
                    onClick={() => setActiveTab('warmup')}
                    icon="🧘‍♀️"
                    label="Calentar"
                    color="var(--color-warmup)"
                />
                <NavButton
                    active={activeTab === 'difficulties'}
                    onClick={() => setActiveTab('difficulties')}
                    icon="🤸‍♀️"
                    label="Técnica"
                    color="var(--color-difficulty)"
                />
                <NavButton
                    active={activeTab === 'apparatus'}
                    onClick={() => setActiveTab('apparatus')}
                    icon="🎀"
                    label="Aparatos"
                    color="var(--color-apparatus)"
                />
                <NavButton
                    active={activeTab === 'analyzer'}
                    onClick={() => setActiveTab('analyzer')}
                    icon="📷"
                    label="Corregir"
                    color="var(--color-analyzer)"
                />
            </nav>
        </div>
    );
};

const NavButton = ({ active, onClick, icon, label, color }: { active: boolean, onClick: () => void, icon: string, label: string, color?: string }) => (
    <button
        onClick={onClick}
        style={{
            background: 'transparent',
            color: active ? (color || 'var(--color-primary)') : 'var(--color-text-muted)',
            flex: 1,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            gap: '4px',
            opacity: active ? 1 : 0.6,
            transition: 'all 0.2s',
            transform: active ? 'scale(1.05)' : 'scale(1)',
            border: 'none',
            cursor: 'pointer',
            fontWeight: active ? 600 : 500
        }}
    >
        <span style={{ fontSize: '1.6rem', marginBottom: '0px', filter: active ? 'none' : 'grayscale(100%)', transition: 'filter 0.2s' }}>{icon}</span>
        {label}
    </button>
);

export default Layout;
