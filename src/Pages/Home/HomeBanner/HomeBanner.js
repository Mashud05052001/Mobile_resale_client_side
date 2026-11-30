import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiBadgeCheck, HiOutlineShieldCheck, HiStar } from 'react-icons/hi';
import bannerImg from '../../../media/Images/Pictures/HomeBanner.png'
import BannerTypeWritter from './BannerTypeWritter';

const Stat = ({ value, label }) => (
    <div>
        <p className='text-2xl font-extrabold tracking-tight sm:text-3xl'>{value ?? '—'}</p>
        <p className='text-xs font-medium text-base-content/55 sm:text-sm'>{label}</p>
    </div>
);

const HomeBanner = ({ stats }) => {
    return (
        <section className='hero-backdrop relative overflow-hidden'>
            <div className='pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-base-200' aria-hidden='true' />
            <div className='relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 md:pt-16 lg:grid-cols-2 lg:px-8 lg:pb-24'>
                <div className='animate-fade-up'>
                    <span className='section-eyebrow'><HiOutlineShieldCheck className='h-4 w-4' /> Trusted second-hand marketplace</span>
                    <h1 className='mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl'>
                        Great phones.<br />
                        <span className='text-gradient'>Fair prices.</span><br />
                        Zero guesswork.
                    </h1>
                    <div className='mt-5 min-h-[56px] max-w-xl text-lg text-base-content/65'>
                        <BannerTypeWritter />
                    </div>
                    <div className='mt-8 flex flex-wrap gap-3'>
                        <Link to='/categories' className='btn-gradient btn-lg h-14 rounded-2xl px-7 text-base'>
                            Check Our Products <HiArrowRight className='ml-1 h-5 w-5' />
                        </Link>
                        <Link to='/dashboard/addProduct' className='btn btn-lg h-14 rounded-2xl border-base-300 bg-base-100 px-7 text-base text-base-content hover:border-primary hover:bg-base-100'>
                            Sell your phone
                        </Link>
                    </div>
                    <div className='mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-base-300/70 pt-6'>
                        <Stat value={stats?.available} label='Phones for sale' />
                        <Stat value={stats?.brands} label='Brands' />
                        <Stat value={stats?.verifiedSellers} label='Verified sellers' />
                    </div>
                </div>

                <div className='relative mx-auto w-full max-w-md lg:max-w-none'>
                    <div className='absolute inset-8 rounded-full bg-gradient-to-tr from-primary/40 via-fuchsia-500/30 to-secondary/40 blur-3xl' aria-hidden='true' />
                    <div className='relative aspect-square'>
                        <img src={bannerImg} alt='Two smartphones' className='relative z-10 mx-auto h-full w-full animate-float object-contain drop-shadow-2xl' />
                        <div className='absolute left-0 top-[18%] z-20 hidden animate-fade-up items-center gap-3 rounded-2xl border border-base-300/70 bg-base-100/90 p-3 pr-4 shadow-lift backdrop-blur sm:flex' style={{ animationDelay: '200ms' }}>
                            <span className='grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent'><HiBadgeCheck className='h-6 w-6' /></span>
                            <div>
                                <p className='text-sm font-bold'>Verified sellers</p>
                                <p className='text-xs text-base-content/55'>Checked by our team</p>
                            </div>
                        </div>
                        <div className='absolute bottom-[12%] right-0 z-20 hidden animate-fade-up items-center gap-3 rounded-2xl border border-base-300/70 bg-base-100/90 p-3 pr-4 shadow-lift backdrop-blur sm:flex' style={{ animationDelay: '350ms' }}>
                            <span className='grid h-10 w-10 place-items-center rounded-xl bg-secondary/20 text-secondary'><HiStar className='h-6 w-6' /></span>
                            <div>
                                <p className='text-sm font-bold'>Big savings</p>
                                <p className='text-xs text-base-content/55'>vs. the original price</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeBanner;
