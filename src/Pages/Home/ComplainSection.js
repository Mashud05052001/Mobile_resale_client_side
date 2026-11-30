import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import bannerImg from '../../media/Images/Pictures/HomeBanner.png';

// Closing call to action: sell a phone, or get help
const ComplainSection = () => {
    return (
        <section className='relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-violet-600 to-fuchsia-600 px-6 py-12 text-white shadow-lift sm:px-12 md:py-16'>
            <div className='absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl' aria-hidden='true' />
            <div className='absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-secondary/30 blur-3xl' aria-hidden='true' />
            <div className='relative grid items-center gap-10 md:grid-cols-5'>
                <div className='md:col-span-3'>
                    <h2 className='text-3xl font-extrabold tracking-tight md:text-4xl'>Got a phone in a drawer? Turn it into cash.</h2>
                    <p className='mt-3 max-w-lg text-white/80'>List it in under two minutes and reach buyers across Bangladesh. Have a problem with a seller? Our team is one message away.</p>
                    <div className='mt-7 flex flex-wrap gap-3'>
                        <Link to='/dashboard/addProduct' className='btn h-12 rounded-2xl border-0 bg-white px-6 text-primary hover:bg-white/90'>
                            Start selling <HiArrowRight className='ml-1 h-5 w-5' />
                        </Link>
                        <Link to='/contactUs' className='btn h-12 rounded-2xl border-white/40 bg-white/10 px-6 text-white hover:border-white hover:bg-white/20'>
                            Report a problem
                        </Link>
                    </div>
                </div>
                <div className='hidden md:col-span-2 md:block'>
                    <img src={bannerImg} alt='' className='mx-auto max-h-64 -rotate-6 drop-shadow-2xl' />
                </div>
            </div>
        </section>
    );
};

export default ComplainSection;
