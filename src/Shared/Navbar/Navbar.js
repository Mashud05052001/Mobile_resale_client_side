import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HiOutlineMenuAlt3, HiX, HiOutlineViewGrid, HiOutlineLogout } from 'react-icons/hi';
import { AuthContext } from '../../Context/UserContext';
import Logo from '../Logo/Logo';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/categories', label: 'Phones' },
    { to: '/about', label: 'About' },
    { to: '/blogs', label: 'Blog' },
    { to: '/contactUs', label: 'Contact' },
];

export const Avatar = ({ user, className = 'h-10 w-10' }) => {
    const [broken, setBroken] = useState(false);
    const initials = (user?.displayName || user?.email || '?').split(/[\s@]/).filter(Boolean).slice(0, 2).map(s => s[0]).join('').toUpperCase();
    if (user?.photoURL && !broken) {
        return <img src={user.photoURL} onError={() => setBroken(true)} alt='' referrerPolicy='no-referrer' className={`${className} rounded-full object-cover ring-2 ring-base-100`} />;
    }
    return <span className={`${className} grid place-items-center rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-sm font-bold text-white`}>{initials}</span>;
};

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const profileRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    useEffect(() => { setMenuOpen(false); setProfileOpen(false); }, [location.pathname]);
    useEffect(() => {
        const close = e => { if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false); };
        document.addEventListener('mousedown', close);
        return () => document.removeEventListener('mousedown', close);
    }, []);

    const handleLogout = () => {
        logout().then(result => result).catch(error => console.log(error))
    }
    const linkClass = ({ isActive }) =>
        `relative rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-primary/10 text-primary' : 'text-base-content/70 hover:text-base-content hover:bg-base-content/5'}`;

    return (
        <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'border-b border-base-300/70 bg-base-100/80 shadow-soft backdrop-blur-xl' : 'bg-transparent'}`}>
            <nav className='mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8'>
                <Logo />

                <ul className='hidden items-center gap-1 lg:flex'>
                    {links.map(l => <li key={l.to}><NavLink to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink></li>)}
                </ul>

                <div className='flex items-center gap-2 sm:gap-3'>
                    <ThemeToggle />
                    {
                        user ?
                            <div className='relative' ref={profileRef}>
                                <button type='button' onClick={() => setProfileOpen(o => !o)} aria-label='Account menu'
                                    className='flex items-center gap-2 rounded-full border border-base-300 bg-base-100 p-1 pr-1 transition hover:border-primary/40 sm:pr-3'>
                                    <Avatar user={user} className='h-8 w-8' />
                                    <span className='hidden max-w-[120px] truncate text-sm font-semibold sm:block'>{user.displayName || 'Account'}</span>
                                </button>
                                {
                                    profileOpen &&
                                    <div className='absolute right-0 mt-3 w-64 origin-top-right animate-fade-up rounded-2xl border border-base-300 bg-base-100 p-2 shadow-lift'>
                                        <div className='flex items-center gap-3 rounded-xl p-3'>
                                            <Avatar user={user} className='h-10 w-10' />
                                            <div className='min-w-0'>
                                                <p className='truncate font-semibold'>{user.displayName || 'Mobile Vend user'}</p>
                                                <p className='truncate text-xs text-base-content/60'>{user.email}</p>
                                            </div>
                                        </div>
                                        <div className='my-1 h-px bg-base-300' />
                                        <Link to='/dashboard' className='flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-base-200'>
                                            <HiOutlineViewGrid className='h-5 w-5 text-primary' /> Dashboard
                                        </Link>
                                        <button type='button' onClick={handleLogout} className='flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-error hover:bg-error/10'>
                                            <HiOutlineLogout className='h-5 w-5' /> Logout
                                        </button>
                                    </div>
                                }
                            </div>
                            :
                            <div className='hidden items-center gap-2 sm:flex'>
                                <Link to='/authentications/login' className='btn btn-ghost btn-sm h-10 rounded-full px-4'>Login</Link>
                                <Link to='/authentications/signup' className='btn-gradient btn-sm h-10 rounded-full px-5'>Get started</Link>
                            </div>
                    }
                    <button type='button' className='grid h-10 w-10 place-items-center rounded-full border border-base-300 bg-base-100 lg:hidden'
                        onClick={() => setMenuOpen(o => !o)} aria-label='Open menu' aria-expanded={menuOpen}>
                        {menuOpen ? <HiX className='h-5 w-5' /> : <HiOutlineMenuAlt3 className='h-5 w-5' />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <div className={`overflow-hidden border-base-300 bg-base-100/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${menuOpen ? 'max-h-[480px] border-b' : 'max-h-0'}`}>
                <ul className='mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6'>
                    {links.map(l => <li key={l.to}><NavLink to={l.to} end={l.end} className={({ isActive }) => `block rounded-xl px-4 py-3 font-semibold ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-base-200'}`}>{l.label}</NavLink></li>)}
                    {
                        !user &&
                        <li className='mt-2 grid grid-cols-2 gap-2'>
                            <Link to='/authentications/login' className='btn btn-outline rounded-xl'>Login</Link>
                            <Link to='/authentications/signup' className='btn-gradient rounded-xl'>Sign up</Link>
                        </li>
                    }
                </ul>
            </div>
        </header>
    );
};

export default Navbar;
