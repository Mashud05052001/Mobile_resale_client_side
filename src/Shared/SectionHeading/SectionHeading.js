import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';

// Eyebrow + title + optional "see all" link used by home page sections
const SectionHeading = ({ eyebrow, title, text, linkTo, linkLabel = 'See all', center = false }) => (
    <div className={`mb-8 flex flex-wrap items-end gap-4 ${center ? 'justify-center text-center' : 'justify-between'}`}>
        <div className={center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
            {eyebrow && <span className='section-eyebrow'>{eyebrow}</span>}
            <h2 className='section-title mt-3'>{title}</h2>
            {text && <p className='mt-2 text-base-content/60'>{text}</p>}
        </div>
        {linkTo &&
            <Link to={linkTo} className='group inline-flex items-center gap-1.5 text-sm font-bold text-primary'>
                {linkLabel} <HiArrowRight className='h-4 w-4 transition group-hover:translate-x-1' />
            </Link>}
    </div>
);

export default SectionHeading;
