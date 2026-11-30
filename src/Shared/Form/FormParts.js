import React from 'react';

// Labelled form field
export const Field = ({ label, hint, children, wide }) => (
    <label className={`block ${wide ? 'sm:col-span-2' : ''}`}>
        <span className='field-label'>{label}</span>
        {children}
        {hint && <span className='mt-1 block text-xs text-base-content/50'>{hint}</span>}
    </label>
);

// Numbered card that groups related fields
export const FormCard = ({ step, title, text, children }) => (
    <div className='surface p-6'>
        <div className='mb-5 flex items-start gap-3'>
            <span className='grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-content'>{step}</span>
            <div>
                <h2 className='font-bold'>{title}</h2>
                <p className='text-sm text-base-content/55'>{text}</p>
            </div>
        </div>
        <div className='grid gap-4 sm:grid-cols-2'>{children}</div>
    </div>
);
