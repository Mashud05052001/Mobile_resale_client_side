import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { HiOutlineTag, HiOutlineLockClosed, HiArrowRight } from 'react-icons/hi';

// Shown to a signed-in user who opens a page meant for another role (instead of logging them out)
const RoleRequired = ({ need, role }) => {
    const [working, setWorking] = useState(false);
    const becomeSeller = async () => {
        setWorking(true);
        try {
            const res = await fetch(`${process.env.REACT_APP_server_url}/users/become-seller`, {
                method: 'POST',
                headers: { authorization: `bearer ${localStorage.getItem('token')}` },
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data?.message || 'Could not switch your account');
            toast.success('Your account can now sell phones!');
            // Reload so every page picks up the new role
            window.location.reload();
        }
        catch (err) {
            toast.error(err.message);
            setWorking(false);
        }
    };

    const isSellerPage = need === 'seller';
    return (
        <div className='surface mx-auto my-6 max-w-xl p-8 text-center sm:p-10'>
            <span className='mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary'>
                {isSellerPage ? <HiOutlineTag className='h-7 w-7' /> : <HiOutlineLockClosed className='h-7 w-7' />}
            </span>
            <h1 className='mt-5 text-2xl font-extrabold tracking-tight'>
                {isSellerPage ? 'Start selling on Mobile Vend' : 'Admins only'}
            </h1>
            <p className='mt-2 text-base-content/60'>
                {isSellerPage
                    ? (role === 'buyer'
                        ? 'Your account is set up for buying. Switch it to a seller account to list your phones — you can still buy phones too.'
                        : 'This page is for sellers.')
                    : 'This page is only available to Mobile Vend admins.'}
            </p>
            <div className='mt-7 flex flex-wrap justify-center gap-3'>
                {isSellerPage && role === 'buyer' &&
                    <button type='button' onClick={becomeSeller} disabled={working} className='btn-gradient h-12 rounded-2xl px-6'>
                        {working ? 'Switching…' : 'Become a seller'} {!working && <HiArrowRight className='ml-1 h-5 w-5' />}
                    </button>}
                <Link to='/dashboard' className='btn h-12 rounded-2xl border-base-300 bg-base-100 px-6 text-base-content hover:border-primary hover:bg-base-100'>
                    Go to my dashboard
                </Link>
            </div>
        </div>
    );
};

export default RoleRequired;
