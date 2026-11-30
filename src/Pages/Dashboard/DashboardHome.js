import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import { MENUS } from '../../Outlet/dashboardMenus';

const blurbs = {
    '/dashboard/allSeller': 'Verify trusted sellers or remove accounts.',
    '/dashboard/allBuyer': 'See every buyer and remove accounts if needed.',
    '/dashboard/reportedItems': 'Review listings that buyers have reported.',
    '/dashboard/addProduct': 'List a phone with a photo, condition and price.',
    '/dashboard/products': 'Promote, review or delete your listings.',
    '/dashboard/buyers': 'See who bought your phones.',
    '/dashboard/orders': 'Pay for booked phones and see your purchases.',
    '/dashboard/wishlist': 'Phones you saved — buy them in one step.',
};

// Landing page of /dashboard with shortcuts for the user's role
const DashboardHome = ({ role, user }) => (
    <div>
        <div className='relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-violet-600 to-fuchsia-600 p-8 text-white shadow-lift'>
            <div className='absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl' aria-hidden='true' />
            <p className='relative text-sm font-semibold text-white/70'>Dashboard</p>
            <h1 className='relative mt-1 text-3xl font-extrabold'>Hello, {user?.displayName?.split(' ')[0] || 'there'} 👋</h1>
            <p className='relative mt-2 max-w-lg text-white/80'>
                {role === 'admin' && 'Keep the marketplace safe and trustworthy.'}
                {role === 'seller' && 'Manage your listings and see who bought your phones.'}
                {role === 'buyer' && 'Track your bookings, pay and keep a wishlist.'}
                {!role && 'Loading your account…'}
            </p>
        </div>
        <div className='mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
            {!role && Array.from({ length: 3 }, (_, i) => <div key={i} className='skeleton h-36 rounded-3xl' />)}
            {(MENUS[role] || []).map(({ to, label, Icon }) => (
                <Link key={to} to={to} className='surface group p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift'>
                    <span className='grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-content'>
                        <Icon className='h-6 w-6' />
                    </span>
                    <h2 className='mt-4 flex items-center gap-2 text-lg font-bold'>{label} <HiArrowRight className='h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100' /></h2>
                    <p className='mt-1 text-sm text-base-content/60'>{blurbs[to]}</p>
                </Link>
            ))}
        </div>
    </div>
);

export default DashboardHome;
