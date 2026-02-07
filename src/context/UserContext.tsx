import { createContext, useContext, useState, type ReactNode } from 'react';
import type { UserProfile } from '../types';

interface UserContextType {
    profile: UserProfile | null;
    setProfile: (profile: UserProfile) => void;
    hasCompletedOnboarding: boolean;
    completeOnboarding: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

    const completeOnboarding = () => {
        setHasCompletedOnboarding(true);
        // Here we could persist to localStorage
        if (profile) {
            localStorage.setItem('rg_user_profile', JSON.stringify(profile));
        }
    };

    return (
        <UserContext.Provider value={{ profile, setProfile, hasCompletedOnboarding, completeOnboarding }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
