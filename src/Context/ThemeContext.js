import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

// Light/dark theme, saved in localStorage. index.html applies it before React loads.
const ThemeContext = createContext({ theme: 'light', toggleTheme: () => { } });

const currentTheme = () =>
    document.documentElement.getAttribute('data-theme') === 'venddark' ? 'dark' : 'light';

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(currentTheme);

    useEffect(() => {
        const root = document.documentElement;
        root.setAttribute('data-theme', theme === 'dark' ? 'venddark' : 'vendlight');
        root.classList.toggle('dark', theme === 'dark');
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0E0C1B' : '#6D5DFC');
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme(prev => {
            const next = prev === 'dark' ? 'light' : 'dark';
            localStorage.setItem('theme', next);
            return next;
        });
    }, []);

    return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
