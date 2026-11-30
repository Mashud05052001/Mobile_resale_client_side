import React from 'react';
import { HiOutlineSwitchVertical } from 'react-icons/hi';

// Title, phone count and sort control above a phone grid
const SortBar = ({ title, total, sorting, onSort }) => (
    <div className='mb-6 flex flex-wrap items-end justify-between gap-4'>
        <div>
            <h2 className='text-2xl font-extrabold tracking-tight'>{title}</h2>
            <p className='mt-1 text-sm text-base-content/55' data-testid='phone-count'>
                {total === undefined ? 'Loading phones…' : `${total} ${total === 1 ? 'phone' : 'phones'} available`}
            </p>
        </div>
        <label className='flex items-center gap-2 rounded-full border border-base-300 bg-base-100 py-1 pl-4 pr-1 shadow-soft'>
            <HiOutlineSwitchVertical className='h-4 w-4 text-base-content/50' />
            <span className='sr-only'>Sort phones</span>
            <select name='sort' value={sorting} onChange={e => onSort(e.target.value)}
                className='select select-sm h-9 rounded-full border-0 bg-transparent pl-1 font-semibold focus:outline-none'>
                <option value='new'>Newest first</option>
                <option value='lth'>Price: low to high</option>
                <option value='htl'>Price: high to low</option>
            </select>
        </label>
    </div>
);

export default SortBar;
