import React from 'react';

// Shown when the API can't be reached or returns an error, instead of an endless spinner
const ServerError = ({ message = "We couldn't load data from the server right now." }) => {
    return (
        <div className='my-10 mx-auto max-w-xl rounded-xl border border-red-200 bg-red-50 p-6 text-center'>
            <p className='text-lg font-semibold text-red-600'>{message}</p>
            <p className='mt-1 text-sm text-black/60'>Please check your connection or try again in a moment.</p>
            <button
                onClick={() => window.location.reload()}
                className='btn btn-sm mt-4 border-none bg-primary text-black hover:bg-secondary'>
                Try again
            </button>
        </div>
    );
};

export default ServerError;
