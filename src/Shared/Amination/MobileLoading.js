import React from 'react';
import { LogoMark } from '../Logo/Logo';

// Page-level loader: the brand mark with a spinning ring
const MobileLoading = ({ label = 'Loading…' }) => {
    return (
        <section className='flex w-full flex-col items-center justify-center gap-4 py-16' role='status' aria-live='polite'>
            <span className='relative grid h-20 w-20 place-items-center'>
                <span className='absolute inset-0 animate-spin rounded-full border-4 border-primary/15 border-t-primary' />
                <LogoMark className='h-11 w-11 animate-pulse' />
            </span>
            <span className='text-sm font-semibold text-base-content/50'>{label}</span>
        </section>
    );
};

export default MobileLoading;
