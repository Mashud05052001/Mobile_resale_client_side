import React from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../Shared/Footer/Footer';
import Navbar from '../Shared/Navbar/Navbar';
import ScrollToTop from '../Shared/ScrollToTop/ScrollToTop';

const Main = () => {
    return (
        <div className='flex min-h-screen flex-col'>
            <ScrollToTop />
            <Navbar />
            <main className='flex-1'>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Main;
