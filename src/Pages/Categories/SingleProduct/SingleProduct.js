import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ImageZoom from 'react-image-zooom';
import ModalForBuyProduct from './ModalForBuyProduct/ModalForBuyProduct';
import { AuthContext } from '../../../Context/UserContext';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import {
    HiBadgeCheck, HiOutlineFlag, HiOutlineHeart, HiOutlineShoppingBag, HiOutlineLocationMarker, HiOutlineClock,
    HiOutlineCalendar, HiOutlineShieldCheck, HiOutlineMail, HiOutlinePhone, HiChevronLeft, HiOutlineChatAlt2,
} from 'react-icons/hi';
import { useAuser } from '../../../CustomHook/useAuser';
import { conditionTone, listedAt, savingPercent, shortCondition, taka } from '../../../utils/format';

const Spec = ({ Icon, label, value }) => (
    <div className='flex items-start gap-3 rounded-2xl bg-base-200/70 p-4'>
        <span className='grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-base-100 text-primary shadow-sm'><Icon className='h-5 w-5' /></span>
        <div className='min-w-0'>
            <p className='text-xs font-medium text-base-content/55'>{label}</p>
            <p className='truncate font-semibold'>{value || '—'}</p>
        </div>
    </div>
);

const ProductSkeleton = () => (
    <div className='grid gap-8 lg:grid-cols-2' aria-hidden='true'>
        <div className='skeleton aspect-square rounded-3xl' />
        <div className='space-y-4'>
            <div className='skeleton h-5 w-24' /><div className='skeleton h-10 w-3/4' /><div className='skeleton h-8 w-40' />
            <div className='grid grid-cols-2 gap-3 pt-4'>{Array.from({ length: 6 }, (_, i) => <div key={i} className='skeleton h-16' />)}</div>
        </div>
    </div>
);

const SingleProduct = () => {
    const [phoneInfo, setPhoneInfo] = useState({});
    const [sellerInfo, setSellerInfo] = useState({});
    const [showModal, setShowModal] = useState(null);
    const [loading, setLoading] = useState(true);
    const phoneId = useParams().id;
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    // receiving the phone information
    const customerInfo = useAuser(user?.email, user?.providerData[0]?.providerId);
    useEffect(() => {
        axios.get(`${process.env.REACT_APP_server_url}/singlePhone/${phoneId}`, {
            headers: {
                authorization: `bearer ${localStorage.getItem("token")}`
            }
        })
            .then(result => {
                setPhoneInfo(result.data);

                fetch(`${process.env.REACT_APP_server_url}/users?id=${result?.data?.sellerDbId}`, {
                    headers: {
                        authorization: `bearer ${localStorage.getItem("token")}`
                    }
                })
                    .then(res => res.json())
                    .then(data => setSellerInfo(data || {}))
                    .catch(() => toast.error('Could not load the seller information.'))
                    .finally(() => setLoading(false));
            })
            .catch(() => {
                toast.error('Could not load this phone. Please try again later.');
                setLoading(false);
            })
    }, [phoneId])
    const { condition, imageURL, model, name, purchasedPrice, sellingPrice, sellingReason, state, status, usingTime, area, detailes, soldStatus } = phoneInfo;
    const sortDate = listedAt(phoneInfo).date;
    const saving = savingPercent(purchasedPrice, sellingPrice);
    // Your own listing if it was listed from your account (same email or same user id)
    const isOwnPhone = Boolean(phoneInfo?._id) && (
        String(phoneInfo.sellerDbId) === localStorage.getItem('secretCode') ||
        (Boolean(sellerInfo?.email) && sellerInfo.email.toLowerCase() === String(user?.email).toLowerCase()));

    // handling the order section
    const handleBuy = () => {
        if (isOwnPhone) {
            toast.error("You cann't buy your own product. If you want you can delete this product from dashboard");
        }
        else {
            setShowModal(true);
        }
    }
    // handling the wiselist section
    const handleWiseList = () => {
        if (isOwnPhone) {
            toast.error("You cann't add your own product in your wiselist. If you want you can delete this product from dashboard");
        }
        else {
            const information = {
                userName: user?.displayName,
                userEmail: user?.email,
                userId: customerInfo?._id || localStorage.getItem('secretCode'),
                phone: name,
                phoneId: phoneInfo?._id,
                price: phoneInfo?.sellingPrice,
                sellerId: sellerInfo?._id,
                soldStatus: false,
            }

            Swal.fire({
                title: 'Do you want to add this phone on your wiselist?',
                showCancelButton: true,
                confirmButtonText: 'OK',
            }).then((result) => {
                if (result.isConfirmed) {
                    fetch(`${process.env.REACT_APP_server_url}/wiseList`, {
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
                                toast.success('You have successfully added this item to your wiselist');
                            }
                            else if (data.message === 'alreadyAdded') {
                                toast.error("You cann't add same item multiple time. Please check your wiselist to buy.");
                            }
                        })
                }
            })
        }
    }
    // report handeling
    const handleReport = (id) => {
        if (isOwnPhone) {
            toast.error("You can't report on your item");
        }
        else {
            Swal.fire({
                title: 'Do you want to make a report on this item?',
                showCancelButton: true,
                confirmButtonText: 'OK',
            }).then((result) => {
                if (result.isConfirmed) {
                    fetch(`${process.env.REACT_APP_server_url}/allPhones?id=${id}`, {
                        method: "PATCH",
                        headers: {
                            authorization: `bearer ${localStorage.getItem('token')}`,
                        }
                    })
                        .then(res => res.json())
                        .then(data => {
                            if (data.acknowledged) {
                                toast.success('You have successfully report on this item.')
                                navigate('/categories');
                            }
                            else {
                                toast.error(data?.message || 'Could not report this listing.');
                            }
                        });
                }
            })
        }
    }

    if (loading) return <ProductSkeleton />;
    if (!phoneInfo?._id) {
        return (
            <div className='surface mx-auto max-w-lg p-10 text-center'>
                <h1 className='text-xl font-bold'>This phone isn't available</h1>
                <p className='mt-2 text-base-content/60'>It may have been removed by the seller.</p>
                <Link to='/categories' className='btn btn-primary mt-6 rounded-full'>Browse phones</Link>
            </div>
        );
    }

    return (
        <>
            <Link to='/categories' className='mb-5 inline-flex items-center gap-1 text-sm font-semibold text-base-content/60 hover:text-primary'>
                <HiChevronLeft className='h-4 w-4' /> Back to all phones
            </Link>
            <section className='grid gap-8 lg:grid-cols-12'>
                {/* Gallery */}
                <div className='lg:col-span-6'>
                    <div className='relative overflow-hidden rounded-[2rem] border border-base-300/70 bg-gradient-to-b from-white to-slate-100 p-6 shadow-soft sm:p-10'>
                        <div className='absolute left-5 top-5 z-10 flex gap-2'>
                            <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${conditionTone(condition)}`}>{shortCondition(condition)}</span>
                            {saving > 0 && <span className='rounded-full bg-neutral px-3 py-1 text-xs font-bold text-neutral-content'>Save {saving}%</span>}
                        </div>
                        <div className='mx-auto flex aspect-square max-w-md items-center justify-center [&_img]:!max-h-full [&_img]:!w-auto [&_img]:object-contain'>
                            <ImageZoom src={imageURL} alt={name} zoom='200' />
                        </div>
                        <p className='mt-2 text-center text-xs text-slate-400'>Hover or tap the photo to zoom</p>
                    </div>
                </div>

                {/* Info */}
                <div className='lg:col-span-6'>
                    <p className='text-sm font-bold uppercase tracking-wider text-primary'>{model}</p>
                    <h1 className='mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl'>{name}</h1>
                    <div className='mt-4 flex flex-wrap items-end gap-3'>
                        <p className='text-4xl font-extrabold tracking-tight text-primary'>{taka(sellingPrice)}</p>
                        {Number(purchasedPrice) > Number(sellingPrice) &&
                            <p className='pb-1 text-base-content/45'>Bought for <span className='line-through'>{taka(purchasedPrice)}</span></p>}
                    </div>

                    <div className='mt-6 grid grid-cols-2 gap-3'>
                        <Spec Icon={HiOutlineShieldCheck} label='Authenticity' value={status} />
                        <Spec Icon={HiOutlineClock} label='Used' value={usingTime ? `${usingTime} Months` : ''} />
                        <Spec Icon={HiOutlineLocationMarker} label='Location' value={`${area}, ${state}`} />
                        <Spec Icon={HiOutlineCalendar} label='Listed on' value={sortDate} />
                    </div>

                    <div className='mt-6 rounded-2xl border border-base-300/70 p-5'>
                        <p className='text-xs font-bold uppercase tracking-wider text-base-content/50'>Reason for selling</p>
                        <p className='mt-1 font-semibold'>{sellingReason}</p>
                        {detailes && <>
                            <p className='mt-4 text-xs font-bold uppercase tracking-wider text-base-content/50'>Description</p>
                            <p className='mt-1 whitespace-pre-line text-sm leading-relaxed text-base-content/75'>{detailes}</p>
                        </>}
                    </div>

                    {/* Seller */}
                    <div className='surface mt-6 p-5'>
                        <div className='flex items-center justify-between gap-3'>
                            <div className='flex items-center gap-3'>
                                <span className='grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-fuchsia-500 text-lg font-bold text-white'>
                                    {(sellerInfo?.name || '?')[0]}
                                </span>
                                <div>
                                    <p className='flex items-center gap-1 font-bold'>
                                        {sellerInfo?.name}
                                        {(sellerInfo?.status === 'verified') && <HiBadgeCheck title='The Seller Is Verified' className='h-5 w-5 text-accent' />}
                                    </p>
                                    <p className='text-xs text-base-content/55'>{sellerInfo?.status === 'verified' ? 'Verified seller' : 'Seller'}</p>
                                </div>
                            </div>
                            <HiOutlineChatAlt2 className='h-6 w-6 text-base-content/30' />
                        </div>
                        <div className='mt-4 grid gap-2 text-sm sm:grid-cols-2'>
                            <a href={`mailto:${sellerInfo?.email}`} className='flex items-center gap-2 truncate rounded-xl bg-base-200/70 px-3 py-2.5 hover:text-primary'>
                                <HiOutlineMail className='h-4 w-4 shrink-0' /> <span className='truncate'>{sellerInfo?.email}</span>
                            </a>
                            <a href={`tel:${phoneInfo?.sellerNumber}`} className='flex items-center gap-2 rounded-xl bg-base-200/70 px-3 py-2.5 hover:text-primary'>
                                <HiOutlinePhone className='h-4 w-4 shrink-0' /> {phoneInfo?.sellerNumber}
                            </a>
                        </div>
                    </div>

                    {/* Actions */}
                    {soldStatus
                        ? <div className='mt-6 rounded-2xl bg-error/10 p-4 text-center font-bold text-error'>This phone has already been sold</div>
                        : <div className='mt-6 flex flex-wrap gap-3'>
                            <label htmlFor="phoneBuyModal" onClick={() => handleBuy()} className='btn-gradient h-14 flex-1 cursor-pointer rounded-2xl text-base'>
                                <HiOutlineShoppingBag className='mr-2 h-5 w-5' /> Buy This Phone
                            </label>
                            <button className='btn h-14 rounded-2xl border-base-300 bg-base-100 px-6 text-base text-base-content hover:border-primary hover:bg-base-100' onClick={() => handleWiseList()}>
                                <HiOutlineHeart className='mr-2 h-5 w-5' /> Add My Wiselist
                            </button>
                        </div>}
                    <button type='button' data-testid='report-button' onClick={() => handleReport(phoneInfo?._id)}
                        className='mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-base-content/50 hover:text-error'>
                        <HiOutlineFlag className='h-4 w-4' /> Report this listing
                    </button>
                </div>
            </section>
            {
                showModal &&
                <ModalForBuyProduct userName={user?.displayName} userEmail={user?.email} sellerInfo={sellerInfo}
                    phone={name} price={sellingPrice} setShowModal={setShowModal} phoneId={phoneInfo?._id} userId={customerInfo?._id || localStorage.getItem('secretCode')}
                />
            }
        </>
    );
};

export default SingleProduct;
