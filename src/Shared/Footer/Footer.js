import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaGithub, FaInstagram } from 'react-icons/fa';
import Logo from '../Logo/Logo';

const columns = [
    { title: 'Marketplace', links: [['All phones', '/categories'], ['Sell your phone', '/dashboard/addProduct'], ['My orders', '/dashboard/orders'], ['Wishlist', '/dashboard/wishlist']] },
    { title: 'Company', links: [['About us', '/about'], ['Contact', '/contactUs'], ['Blog', '/blogs']] },
    { title: 'Account', links: [['Login', '/authentications/login'], ['Create account', '/authentications/signup'], ['Dashboard', '/dashboard']] },
];
const socials = [
    ['Facebook', 'https://www.facebook.com/profile.php?id=100011564174412', FaFacebookF],
    ['Instagram', 'https://www.instagram.com/m_r_mahi_05_/', FaInstagram],
    ['GitHub', 'https://github.com/Mashud05052001', FaGithub],
];

const Footer = () => {
    return (
        <footer className='mt-24 border-t border-base-300/70 bg-base-100'>
            <div className='mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-5 lg:px-8'>
                <div className='lg:col-span-2'>
                    <Logo />
                    <p className='mt-5 max-w-sm text-sm leading-relaxed text-base-content/60'>
                        Buy and sell pre-owned phones across Bangladesh. Honest condition reports, verified sellers and checkout in a few taps.
                    </p>
                    <div className='mt-6 flex gap-2'>
                        {socials.map(([label, href, Icon]) => (
                            <a key={label} href={href} target='_blank' rel='noreferrer' aria-label={label}
                                className='grid h-10 w-10 place-items-center rounded-full border border-base-300 text-base-content/70 transition hover:-translate-y-0.5 hover:border-primary hover:text-primary'>
                                <Icon className='h-4 w-4' />
                            </a>
                        ))}
                    </div>
                </div>
                {columns.map(col => (
                    <div key={col.title}>
                        <h3 className='text-sm font-bold uppercase tracking-wider text-base-content/50'>{col.title}</h3>
                        <ul className='mt-4 space-y-3'>
                            {col.links.map(([label, to]) => (
                                <li key={label}><Link to={to} className='text-sm font-medium text-base-content/75 transition hover:text-primary'>{label}</Link></li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className='border-t border-base-300/70'>
                <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-base-content/50 sm:flex-row sm:px-6 lg:px-8'>
                    <p>© {new Date().getFullYear()} Mobile Vend. All rights reserved.</p>
                    <p>Made with care in Bangladesh 🇧🇩</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
