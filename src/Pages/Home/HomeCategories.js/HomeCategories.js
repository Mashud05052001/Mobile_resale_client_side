import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import SectionHeading from '../../../Shared/SectionHeading/SectionHeading';

const HomeCategories = ({ categories = [], loading }) => {
    return (
        <section>
            <SectionHeading eyebrow='Shop by brand' title='Categories' text='Pick a brand to see every phone our sellers have listed for it.' linkTo='/categories' linkLabel='See All Categories' />
            <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5'>
                {loading
                    ? Array.from({ length: 10 }, (_, i) => <div key={i} className='skeleton h-36 rounded-3xl' />)
                    : categories.map(item =>
                        <Link to={`/categories/${item._id}?name=${item.name}`} key={item._id}
                            className='group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl border border-base-300/70 bg-base-100 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift'>
                            <span className='absolute inset-x-0 -top-10 mx-auto h-24 w-24 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/25' aria-hidden='true' />
                            <span className='relative grid h-16 w-16 place-items-center rounded-2xl bg-white shadow-inner ring-1 ring-base-300/70'>
                                <img src={item.image} alt='' className='h-9 w-9 object-contain transition duration-300 group-hover:scale-110' />
                            </span>
                            <span className='relative flex items-center gap-1 font-bold'>
                                {item.name}
                                <HiArrowRight className='h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100' />
                            </span>
                        </Link>
                    )}
            </div>
        </section>
    );
};

export default HomeCategories;
