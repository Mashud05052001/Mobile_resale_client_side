import React from 'react';
import { Link } from 'react-router-dom';
import { HiBadgeCheck, HiOutlineLocationMarker, HiOutlineClock, HiSparkles, HiArrowRight } from 'react-icons/hi';
import { conditionTone, savingPercent, shortCondition, taka } from '../../utils/format';

// Product card used on the home page, the catalogue and brand pages
const AllPhones = ({ phoneInfo, promoteIcon }) => {
    // sellerVerified comes from the server with the phone list (no per-card request)
    const { name, model, sellingPrice, purchasedPrice, imageURL, status, state, area, condition, usingTime, sellerVerified, promoteStatus, soldStatus, _id } = phoneInfo;
    const saving = savingPercent(purchasedPrice, sellingPrice);
    const Wrapper = soldStatus ? 'div' : Link;
    const wrapperProps = soldStatus ? {} : { to: `/categories/singlePhone/${_id}` };

    return (
        <Wrapper {...wrapperProps} data-testid='phone-card'
            className={`group relative flex flex-col overflow-hidden rounded-3xl border border-base-300/70 bg-base-100 shadow-soft transition duration-300 ${soldStatus ? 'opacity-70' : 'hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift'}`}>
            {/* Image */}
            <div className='relative m-2 mb-0 overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-white to-slate-100'>
                <img src={imageURL} alt={name} loading='lazy'
                    className='mx-auto aspect-square w-full object-contain p-5 transition duration-500 group-hover:scale-105' />
                <div className='absolute left-3 top-3 flex flex-wrap gap-1.5'>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${conditionTone(condition)}`}>{shortCondition(condition)}</span>
                    {status === 'Copy' && <span className='rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 ring-1 ring-rose-200'>Copy</span>}
                </div>
                <div className='absolute right-3 top-3 flex flex-col items-end gap-1.5'>
                    {
                        promoteStatus && promoteIcon &&
                        <span title='Promoted Product' className='flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-secondary-content shadow'>
                            <HiSparkles className='h-3.5 w-3.5' /> Featured
                        </span>
                    }
                    {
                        sellerVerified &&
                        <span title='Seller is Verified' className='grid h-7 w-7 place-items-center rounded-full bg-white text-accent shadow'>
                            <HiBadgeCheck className='h-5 w-5' />
                        </span>
                    }
                </div>
                {saving > 0 && !soldStatus &&
                    <span className='absolute bottom-3 left-3 rounded-full bg-neutral/85 px-2.5 py-1 text-[11px] font-bold text-neutral-content backdrop-blur'>
                        Save {saving}%
                    </span>}
                {soldStatus &&
                    <div className='absolute inset-0 grid place-items-center bg-base-100/40 backdrop-blur-[2px]'>
                        <span className='rotate-[-8deg] rounded-xl border-2 border-error px-4 py-1 text-lg font-extrabold uppercase tracking-widest text-error'>Already Purchased</span>
                    </div>}
            </div>

            {/* Details */}
            <div className='flex flex-1 flex-col p-4 pt-3.5'>
                <p className='text-[11px] font-bold uppercase tracking-wider text-primary'>{model}</p>
                <h3 className='mt-0.5 truncate font-bold leading-snug' title={name}>{name}</h3>
                <div className='mt-2 space-y-1 text-xs text-base-content/60'>
                    <p className='flex items-center gap-1.5'><HiOutlineLocationMarker className='h-3.5 w-3.5 shrink-0' /> <span className='truncate'>{area}, {state}</span></p>
                    {usingTime && <p className='flex items-center gap-1.5'><HiOutlineClock className='h-3.5 w-3.5 shrink-0' /> Used {usingTime} months</p>}
                </div>
                <div className='mt-auto flex items-end justify-between gap-2 pt-4'>
                    <div>
                        <p data-testid='price' data-price={sellingPrice} className='text-xl font-extrabold tracking-tight'>{taka(sellingPrice)}</p>
                        {Number(purchasedPrice) > Number(sellingPrice) &&
                            <p className='text-xs text-base-content/45 line-through'>{taka(purchasedPrice)}</p>}
                    </div>
                    {!soldStatus &&
                        <span className='grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-content' aria-hidden='true'>
                            <HiArrowRight className='h-4 w-4 transition group-hover:translate-x-0.5' />
                        </span>}
                </div>
            </div>
        </Wrapper>
    );
};

export const PhoneCardSkeleton = () => (
    <div className='flex flex-col overflow-hidden rounded-3xl border border-base-300/70 bg-base-100 p-2' aria-hidden='true'>
        <div className='skeleton aspect-square w-full rounded-[1.25rem]' />
        <div className='space-y-2.5 p-2.5 pt-4'>
            <div className='skeleton h-3 w-16' />
            <div className='skeleton h-4 w-4/5' />
            <div className='skeleton h-3 w-3/5' />
            <div className='skeleton mt-4 h-6 w-24' />
        </div>
    </div>
);

export default AllPhones;
