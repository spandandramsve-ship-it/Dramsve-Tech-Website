import { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const THEMES = {
    LUXURY: 'luxury',
};

export function ThemeProvider({ children }) {
    useEffect(() => {
        document.body.className = 'theme-luxury';
    }, []);

    return (
        <ThemeContext.Provider value={{ theme: 'luxury', isLuxury: true, isClassic: false }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
