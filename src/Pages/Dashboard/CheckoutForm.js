import React, { useEffect, useState } from 'react';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// Luhn checksum, so obviously mistyped card numbers are rejected in demo mode
const isValidCardNumber = number => {
    const digits = number.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0;
    digits.split('').reverse().forEach((d, i) => {
        let n = Number(d);
        if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; }
        sum += n;
    });
    return sum % 10 === 0;
};
const isFutureExpiry = value => {
    const match = /^(\d{2})\s*\/\s*(\d{2})$/.exec(value.trim());
    if (!match) return false;
    const month = Number(match[1]), year = 2000 + Number(match[2]);
    if (month < 1 || month > 12) return false;
    return new Date(year, month) > new Date(); // valid through the end of that month
};

const CheckoutForm = ({ info, wiseList, refetch }) => {
    const { price } = info;
    const [clientSecret, setClientSecret] = useState('');
    const [demoMode, setDemoMode] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const [processing, setProcessing] = useState(false);
    const [demoCard, setDemoCard] = useState({ number: '', expiry: '', cvc: '' });
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();

    useEffect(() => {
        setError('');
        fetch(`${process.env.REACT_APP_server_url}/create-payment-intent`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                authorization: `bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ price })
        })
            .then((res) => res.json())
            .then((data) => {
                if (!data?.clientSecret) throw new Error(data?.message || 'Payment is unavailable right now.');
                setDemoMode(Boolean(data.demo));
                setClientSecret(data.clientSecret);
            })
            .catch(err => setError(err.message));
    }, [price]);

    // Records the payment on our server once the card has been charged (or accepted in demo mode)
    const recordPayment = (id, amount) => {
        const sendData = {
            transactionId: id,
            amount,
            buyerId: localStorage.getItem('secretCode'),
            buyerName: info?.userName,
            buyerEmail: info?.userEmail,
            phoneId: info?.phoneId,
            phoneName: info?.phone,
        }
        return fetch(`${process.env.REACT_APP_server_url}/payments?wiseList=${wiseList}`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                authorization: `bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify(sendData)
        })
            .then(res => res.json())
            .then(data => {
                if (!data.acknowledged) throw new Error(data?.message || 'Payment was taken but could not be recorded.');
                setSuccess('Congrats! Payment completed.');
                setTransactionId(id);
                toast.success('You have successfully paid for this item.');
                if (wiseList) navigate('/dashboard/orders');
                else refetch && refetch();
            });
    };

    const handleDemoSubmit = async event => {
        event.preventDefault();
        setError('');
        if (!isValidCardNumber(demoCard.number)) return setError('Card number is invalid. Use 4242 4242 4242 4242.');
        if (!isFutureExpiry(demoCard.expiry)) return setError('Expiry must be a future date as MM/YY.');
        if (!/^\d{3,4}$/.test(demoCard.cvc)) return setError('CVC must be 3 or 4 digits.');
        setProcessing(true);
        try {
            await recordPayment(`demo_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`, Number(price));
        }
        catch (err) {
            setError(err.message);
            setProcessing(false);
        }
    };

    const handleStripeSubmit = async (event) => {
        event.preventDefault();
        setError('');
        if (!stripe || !elements) return;
        const card = elements.getElement(CardElement);
        if (card === null) return;
        setSuccess('');
        setProcessing(true);
        const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: card,
                billing_details: {
                    name: info?.userName,
                    email: info?.userEmail,
                },
            },
        });
        if (confirmError) {
            setError(confirmError.message);
            setProcessing(false);
            return;
        }
        if (paymentIntent.status === 'succeeded') {
            try {
                await recordPayment(paymentIntent.id, paymentIntent.amount / 100);
            }
            catch (err) {
                setError(err.message);
                setProcessing(false);
            }
        }
    }

    const payButton = (disabled) => (
        <button
            type="submit"
            disabled={disabled}
            className='mx-auto md:mx-0 mt-8 btn btn-sm border-none rounded-md float-right w-32 text-black  tracking-wide text-md font-semibold  bg-gradient-to-r from-secondary via-primary to-primary hover:from-primary hover:via-secondary hover:to-secondary'
        >
            {processing ? 'Paying...' : 'Pay Now'}
        </button>
    );

    return (
        <>
            {
                demoMode ?
                    <form onSubmit={handleDemoSubmit} className='relative'>
                        <p className='mb-3 rounded-md bg-yellow-50 p-2 text-xs text-yellow-800'>
                            Test mode: no real money is charged. Use card <b>4242 4242 4242 4242</b>, any future date and any CVC.
                        </p>
                        <input
                            aria-label='Card number' placeholder='Card number' inputMode='numeric' autoComplete='cc-number'
                            className='input input-bordered input-sm w-full'
                            value={demoCard.number}
                            onChange={e => setDemoCard({ ...demoCard, number: e.target.value })} />
                        <div className='mt-2 grid grid-cols-2 gap-2'>
                            <input
                                aria-label='Expiry date' placeholder='MM/YY' autoComplete='cc-exp'
                                className='input input-bordered input-sm w-full'
                                value={demoCard.expiry}
                                onChange={e => setDemoCard({ ...demoCard, expiry: e.target.value })} />
                            <input
                                aria-label='CVC' placeholder='CVC' inputMode='numeric' autoComplete='cc-csc'
                                className='input input-bordered input-sm w-full'
                                value={demoCard.cvc}
                                onChange={e => setDemoCard({ ...demoCard, cvc: e.target.value })} />
                        </div>
                        {error && <p className='mt-2 text-[14px] text-red-600'>{error}</p>}
                        {payButton(!clientSecret || processing || Boolean(success))}
                    </form>
                    :
                    <form onSubmit={handleStripeSubmit} className='relative'>
                        <CardElement
                            options={{
                                style: {
                                    base: {
                                        fontSize: '16px',
                                        color: '#424770',
                                        '::placeholder': {
                                            color: '#aab7c4',
                                        },
                                    },
                                    invalid: {
                                        color: '#9e2146',
                                    },
                                },
                            }}
                        />
                        {error && <p className='absolute top-[28px] text-[14px] text-red-600'>{error}</p>}
                        {payButton(!stripe || !clientSecret || processing || Boolean(success))}
                    </form>
            }
            {
                success &&
                <div className='mt-2'>
                    <p className='text-green-600'>{success}</p>
                    <p>Your TransactionId: &nbsp;
                        <span className='font-semibold'>
                            {transactionId}
                        </span>
                    </p>
                </div>
            }
        </>
    );
};

export default CheckoutForm;
