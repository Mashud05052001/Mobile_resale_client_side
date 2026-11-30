import React from 'react';
import { Link } from 'react-router-dom';
import '../../Shared/css/commonTextGradient.css';

const steps = [
    { title: 'Sellers list their phones', text: 'Add photos, condition, price, how long you used it and why you are selling. Promote a listing to show it on the home page.' },
    { title: 'Buyers browse and book', text: 'Browse by brand, save phones to your wishlist, and book the one you want with a meet-up location.' },
    { title: 'Pay securely', text: 'Pay for a booked phone online from your dashboard. The listing is then marked as sold.' },
    { title: 'Admins keep it safe', text: 'Admins verify trusted sellers and review listings that buyers report.' },
];

const About = () => (
    <section className='my-16 max-w-4xl mx-auto'>
        <h1 className='text-4xl font-bold text-center text-gradient pb-2'>About Mobile Vend</h1>
        <p className='mt-6 text-center text-lg text-black/70'>
            Mobile Vend is a marketplace for second-hand mobile phones in Bangladesh. We connect people who want
            to sell a phone they no longer use with people looking for a good phone at a fair price.
        </p>
        <div className='mt-12 grid gap-6 sm:grid-cols-2'>
            {steps.map((step, i) => (
                <div key={step.title} className='rounded-xl border p-6 shadow-sm'>
                    <p className='text-sm font-semibold text-primary'>Step {i + 1}</p>
                    <h2 className='mt-1 text-xl font-semibold'>{step.title}</h2>
                    <p className='mt-2 text-black/70'>{step.text}</p>
                </div>
            ))}
        </div>
        <div className='mt-12 text-center'>
            <Link to='/categories' className='btn border-none bg-primary text-black hover:bg-secondary'>Browse phones</Link>
        </div>
    </section>
);

export default About;
