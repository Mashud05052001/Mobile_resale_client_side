import React from 'react';
import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi';
import { useTheme } from '../../Context/ThemeContext';

const ThemeToggle = ({ className = '' }) => {
    const { theme, toggleTheme } = useTheme();
    const dark = theme === 'dark';
    return (
        <button
            type='button'
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Light mode' : 'Dark mode'}
            className={`relative grid h-10 w-10 place-items-center rounded-full border border-base-300 bg-base-100 text-base-content/80 transition hover:border-primary/40 hover:text-primary ${className}`}
        >
            <HiOutlineSun className={`absolute h-5 w-5 transition-all duration-300 ${dark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} />
            <HiOutlineMoon className={`absolute h-5 w-5 transition-all duration-300 ${dark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
        </button>
    );
};

export default ThemeToggle;
