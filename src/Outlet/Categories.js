import React from 'react';
import { useQuery } from '@tanstack/react-query'
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Shared/Navbar/Navbar';
import Footer from '../Shared/Footer/Footer';
import ScrollToTop from '../Shared/ScrollToTop/ScrollToTop';

export const useCategories = () => useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
        const res = await fetch(`${process.env.REACT_APP_server_url}/categories`);
        const data = await res.json();
        return Array.isArray(data) ? data : [];
    },
    retry: 1,
    staleTime: 10 * 60 * 1000,
});

const chip = ({ isActive }) =>
    `flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition ${isActive
        ? 'border-primary bg-primary text-primary-content shadow-lg shadow-primary/25'
        : 'border-base-300 bg-base-100 text-base-content/75 hover:border-primary/40 hover:text-base-content'}`;

const Categories = () => {
    const { data: categories = [], isLoading } = useCategories();
    // Product pages get the full width; the catalogue header is only for browsing
    const isProductPage = useLocation().pathname.includes('/singlePhone/');
    return (
        <div className='flex min-h-screen flex-col'>
            <ScrollToTop />
            <Navbar />
            {!isProductPage && <section className='hero-backdrop border-b border-base-300/60'>
                <div className='mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 lg:px-8'>
                    <span className='section-eyebrow'>Marketplace</span>
                    <h1 className='mt-3 text-3xl font-extrabold tracking-tight md:text-4xl'>Find your next <span className='text-gradient'>phone</span></h1>
                    <p className='mt-2 max-w-xl text-base-content/60'>Every listing shows its real condition, months of use and the seller's reason for selling.</p>
                    <nav aria-label='Brands' className='-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0'>
                        <NavLink to='/categories' end className={chip}>All brands</NavLink>
                        {isLoading
                            ? Array.from({ length: 8 }, (_, i) => <span key={i} className='skeleton h-9 w-24 shrink-0 rounded-full' />)
                            : categories.map(item => (
                                <NavLink key={item._id} to={`/categories/${item._id}?name=${item.name}`} className={chip}>
                                    <img src={item.image} alt='' className='h-4 w-4 rounded-sm bg-white p-[1px] object-contain' />
                                    {item.name}
                                </NavLink>
                            ))}
                    </nav>
                </div>
            </section>}
            <main className='mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8'>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Categories;
