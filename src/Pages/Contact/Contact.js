import React from 'react';
import { FaFacebook, FaGithub, FaInstagram } from 'react-icons/fa';
import '../../Shared/css/commonTextGradient.css';

const links = [
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100011564174412', Icon: FaFacebook },
    { label: 'Instagram', href: 'https://www.instagram.com/m_r_mahi_05_/', Icon: FaInstagram },
    { label: 'GitHub', href: 'https://github.com/Mashud05052001', Icon: FaGithub },
];

const Contact = () => (
    <section className='my-16 max-w-2xl mx-auto text-center'>
        <h1 className='text-4xl font-bold text-gradient pb-2'>Contact Us</h1>
        <p className='mt-6 text-lg text-black/70'>
            Questions about a listing, a payment or your account? Send us a message on any of these and we'll get back to you.
        </p>
        <div className='mt-10 grid gap-4 sm:grid-cols-3'>
            {links.map(({ label, href, Icon }) => (
                <a key={label} href={href} target='_blank' rel='noreferrer'
                    className='flex flex-col items-center gap-2 rounded-xl border p-6 shadow-sm hover:bg-primary/20'>
                    <Icon className='h-8 w-8' />
                    <span className='font-semibold'>{label}</span>
                </a>
            ))}
        </div>
        <p className='mt-10 text-black/60'>
            To report a suspicious phone listing, open the phone and use the <b>Report</b> button so our admins can review it.
        </p>
    </section>
);

export default Contact;
