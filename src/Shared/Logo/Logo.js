import React from 'react';
import { Link } from 'react-router-dom';

// Brand mark: a phone outline with the "M" monogram, readable on light and dark backgrounds
export const LogoMark = ({ className = 'h-10 w-10' }) => (
    <span className={`relative grid place-items-center rounded-2xl bg-gradient-to-br from-primary to-fuchsia-500 text-white shadow-lg shadow-primary/30 ${className}`}>
        <svg viewBox='0 0 32 32' className='h-[62%] w-[62%]' fill='none' aria-hidden='true'>
            <rect x='7.5' y='2.5' width='17' height='27' rx='4' stroke='currentColor' strokeWidth='2.2' />
            <path d='M11.5 20V11.5l4.5 5 4.5-5V20' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' />
            <circle cx='16' cy='25' r='1.3' fill='#FBBF24' />
        </svg>
    </span>
);

const Logo = ({ onClick }) => (
    <Link to='/' onClick={onClick} className='group flex items-center gap-3' aria-label='Mobile Vend home'>
        <LogoMark className='h-10 w-10 transition group-hover:rotate-[-6deg]' />
        <span className='leading-none'>
            <span className='block text-lg font-extrabold tracking-tight'>Mobile<span className='text-primary'>Vend</span></span>
            <span className='block text-[11px] font-medium text-base-content/50'>Second-hand phones you can trust</span>
        </span>
    </Link>
);

export default Logo;
