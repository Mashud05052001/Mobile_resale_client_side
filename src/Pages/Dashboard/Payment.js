import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import CheckoutForm from './CheckoutForm';
import { taka } from '../../utils/format';

// In demo payment mode Stripe is not used, so don't load it (an invalid key makes Stripe.js fail)
const stripePromise = process.env.REACT_APP_PAYMENT_MODE === 'demo' || !process.env.REACT_APP_pk
    ? null
    : loadStripe(process.env.REACT_APP_pk);
const Payment = ({ info, wiseList, refetch }) => {

    const { phone, phoneId, price, userId, _id, userName, userEmail } = info;
    return (
        <>
            <input type="checkbox" id="payment-modal" className="modal-toggle" />
            <div className="modal modal-bottom backdrop-blur-sm sm:modal-middle">
                <div className="modal-box relative max-w-md rounded-3xl border border-base-300 bg-base-100 p-0">
                    <div className='rounded-t-3xl bg-gradient-to-br from-primary to-fuchsia-500 px-6 pb-6 pt-7 text-white'>
                        <label htmlFor="payment-modal" className="btn btn-sm btn-circle absolute right-4 top-4 border-0 bg-white/20 text-white hover:bg-white/30">✕</label>
                        <p className='text-xs font-bold uppercase tracking-wider text-white/70'>Secure checkout</p>
                        <h3 className="mt-1 text-xl font-extrabold">{phone}</h3>
                        <p className='mt-1 text-3xl font-extrabold'>{taka(price)}</p>
                    </div>
                    <div className='p-6'>
                        <Elements stripe={stripePromise} >
                            {/* key: start fresh for each phone instead of keeping the last payment's state */}
                            <CheckoutForm key={info?.phoneId || 'none'} info={info} wiseList={wiseList} refetch={refetch} />
                        </Elements>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Payment;