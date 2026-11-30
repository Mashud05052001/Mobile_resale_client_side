import React from 'react';
import { Link, useRouteError } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';
import bannerImg from '../../media/Images/Pictures/HomeBanner.png';
import Logo from '../Logo/Logo';

const ErrorPage = () => {
    const error = useRouteError();
    const notFound = error?.status === 404;
    return (
        <section className='hero-backdrop flex min-h-screen flex-col'>
            <div className='mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8'><Logo /></div>
            <div className='mx-auto grid w-full max-w-5xl flex-1 items-center gap-10 px-4 pb-16 sm:px-6 md:grid-cols-2'>
                <div className='text-center md:text-left'>
                    <p className='text-8xl font-extrabold tracking-tighter text-gradient'>{error?.status || 'Oops'}</p>
                    <h1 className='mt-4 text-3xl font-extrabold tracking-tight'>
                        {notFound ? 'This page went missing' : 'Something went wrong'}
                    </h1>
                    <p className='mt-3 text-base-content/60'>
                        {notFound
                            ? "The page you're looking for doesn't exist or was moved."
                            : (error?.statusText || error?.message || 'An unexpected error happened. Please try again.')}
                    </p>
                    <Link to='/' className='btn-gradient mt-8 h-12 rounded-2xl px-6'>
                        <HiArrowLeft className='mr-2 h-5 w-5' /> Click here to go back to home page
                    </Link>
                </div>
                <img src={bannerImg} alt='' className='mx-auto max-h-96 rotate-6 animate-float opacity-90 drop-shadow-2xl' />
            </div>
        </section>
    );
};

export default ErrorPage;
