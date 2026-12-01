import React from 'react';
import toast from 'react-hot-toast';
import { taka } from '../../../../utils/format';

const ModalForBuyProduct = ({ userName, userEmail, phone, price, setShowModal, phoneId, userId, sellerInfo }) => {
    const handleSubmit = event => {
        event.preventDefault();
        const form = event.target;
        const information = {
            userName, userEmail, userId, phone, phoneId, price, number: form.number.value, location: form.location.value, soldStatus: false,
            sellerId: sellerInfo?._id,
        }
        fetch(`${process.env.REACT_APP_server_url}/orders`, {
            method: "POST",
            headers: {
                authorization: `bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(information)
        })
            .then(res => res.json())
            .then(data => {
                if (data.acknowledged) {
                    toast.success('You have successfully placed a order');
                    setShowModal(null);
                }
                else if (data.message === 'alreadyAdded') {
                    toast.error("You cann't order same item multiple time. Please check your order list to buy.");
                    setShowModal(null);
                }
                else {
                    toast.error(data?.message === 'forbidden access' ? 'Please log in again to book this phone.' : 'Could not place the booking. Please try again.');
                }
            })
            .catch(() => toast.error('Could not place the booking. Please try again.'))
    }
    return (
        <div>
            <input type="checkbox" id="phoneBuyModal" className="modal-toggle" />
            <div className="modal modal-bottom backdrop-blur-sm sm:modal-middle">
                <div className="modal-box relative max-w-lg rounded-3xl border border-base-300 bg-base-100 p-0">
                    <div className='rounded-t-3xl bg-gradient-to-br from-primary to-fuchsia-500 px-6 pb-6 pt-7 text-white'>
                        <label htmlFor="phoneBuyModal" className="btn btn-sm btn-circle absolute right-4 top-4 border-0 bg-white/20 text-white hover:bg-white/30">✕</label>
                        <p className='text-xs font-bold uppercase tracking-wider text-white/70'>Book this phone</p>
                        <h3 className='mt-1 text-xl font-extrabold'>{phone}</h3>
                        <p className='mt-1 text-2xl font-extrabold'>{taka(price)}</p>
                    </div>
                    <form onSubmit={handleSubmit} className='p-6'>
                        <div className='mb-5 flex items-center gap-3 rounded-2xl bg-base-200/70 p-3 text-sm'>
                            <span className='grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/15 font-bold text-primary'>{(userName || userEmail || '?')[0]}</span>
                            <div className='min-w-0'>
                                <p className='truncate font-semibold'>{userName}</p>
                                <p className='truncate text-base-content/60'>{userEmail}</p>
                            </div>
                        </div>
                        <div className='grid gap-4'>
                            <label className='block'>
                                <span className='field-label'>Your phone number</span>
                                <input type="number" name='number' placeholder='01XXXXXXXXX' className="field" required />
                            </label>
                            <label className='block'>
                                <span className='field-label'>Meet-up location</span>
                                <input type="text" name='location' placeholder='e.g. Mirpur 10 Circle, Dhaka' className="field" required />
                            </label>
                        </div>
                        <p className='mt-4 text-xs text-base-content/55'>The seller will see your booking. You can pay for it any time from <b>My orders</b>.</p>
                        <button type="submit" className='btn-gradient mt-5 h-12 w-full rounded-2xl text-base'>Confirm booking</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ModalForBuyProduct;
