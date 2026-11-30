import React, { useContext } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { HiOutlineViewGrid } from 'react-icons/hi';
import { AuthContext } from '../Context/UserContext';
import { useRole } from '../CustomHook/useRole';
import Navbar, { Avatar } from '../Shared/Navbar/Navbar';
import ScrollToTop from '../Shared/ScrollToTop/ScrollToTop';
import DashboardHome from '../Pages/Dashboard/DashboardHome';
import { MENUS } from './dashboardMenus';


const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [role] = useRole(user?.email, user?.reloadUserInfo?.providerUserInfo[0]?.providerId)
    const { pathname } = useLocation();
    const menu = MENUS[role] || [];
    const current = menu.find(m => pathname.endsWith(m.to));
    const isHome = pathname.replace(/\/$/, '').endsWith('/dashboard');
    const item = ({ isActive }) =>
        `flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${isActive
            ? 'bg-primary text-primary-content shadow-lg shadow-primary/25'
            : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'}`;

    return (
        <section className='min-h-screen'>
            <ScrollToTop />
            <Navbar />
            <div className='mx-auto grid max-w-7xl gap-6 px-4 pb-20 pt-4 sm:px-6 lg:grid-cols-[250px_1fr] lg:px-8'>
                <aside className='lg:sticky lg:top-24 lg:self-start'>
                    <div className='surface p-3'>
                        <div className='hidden items-center gap-3 p-2 pb-4 lg:flex'>
                            <Avatar user={user} className='h-11 w-11' />
                            <div className='min-w-0'>
                                <p className='truncate font-bold'>{user?.displayName || 'Welcome'}</p>
                                <span className='mt-0.5 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary'>{role || '…'}</span>
                            </div>
                        </div>
                        <nav className='flex gap-1 overflow-x-auto lg:flex-col lg:border-t lg:border-base-300/70 lg:pt-3'>
                            <NavLink to='/dashboard' end className={item}><HiOutlineViewGrid className='h-5 w-5' /> Overview</NavLink>
                            {menu.map(({ to, label, Icon }) => (
                                <NavLink key={to} to={to} className={item}><Icon className='h-5 w-5' /> {label}</NavLink>
                            ))}
                        </nav>
                    </div>
                </aside>
                <div className='min-w-0'>
                    {isHome ? <DashboardHome role={role} user={user} /> : <>
                        <h1 className='mb-5 text-2xl font-extrabold tracking-tight sm:text-3xl'>{current?.label || 'Dashboard'}</h1>
                        <Outlet />
                    </>}
                </div>
            </div>
        </section>
    );
};

export default Dashboard;
