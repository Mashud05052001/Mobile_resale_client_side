import React from 'react';
import { HiOutlineExclamation, HiRefresh } from 'react-icons/hi';

// Shown when the API can't be reached or returns an error, instead of an endless spinner
const ServerError = ({ message = "We couldn't load data from the server right now." }) => {
    return (
        <div className='surface mx-auto my-10 max-w-xl p-8 text-center' role='alert'>
            <span className='mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-error/10 text-error'>
                <HiOutlineExclamation className='h-7 w-7' />
            </span>
            <p className='mt-4 text-lg font-bold'>{message}</p>
            <p className='mt-1 text-sm text-base-content/60'>Please check your connection or try again in a moment.</p>
            <button onClick={() => window.location.reload()} className='btn btn-primary btn-sm mt-5 rounded-full px-5'>
                <HiRefresh className='mr-1 h-4 w-4' /> Try again
            </button>
        </div>
    );
};

export default ServerError;
