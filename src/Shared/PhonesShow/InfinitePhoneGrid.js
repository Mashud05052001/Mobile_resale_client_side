import React, { useEffect, useRef } from 'react';
import { HiOutlineSearch } from 'react-icons/hi';
import AllPhones, { PhoneCardSkeleton } from './AllPhones';
import ServerError from '../ServerError/ServerError';
import { PAGE_SIZE } from '../../CustomHook/useInfinitePhones';

export const PhoneGridLayout = ({ children }) => (
    <div className='grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4'>{children}</div>
);

// Renders an infinite-query of phones and fetches the next page when the user nears the bottom
const InfinitePhoneGrid = ({ query, emptyTitle = 'No phones here yet', emptyText = 'Check back soon — new phones are listed every day.' }) => {
    const { data, isLoading, isError, fetchNextPage, hasNextPage, isFetchingNextPage } = query;
    const sentinel = useRef(null);

    useEffect(() => {
        const el = sentinel.current;
        if (!el || !hasNextPage) return;
        // Start loading a little before the bottom is reached so scrolling feels continuous
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && !isFetchingNextPage) fetchNextPage();
        }, { rootMargin: '250px 0px' });
        observer.observe(el);
        return () => observer.disconnect();
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    if (isLoading) {
        return <PhoneGridLayout>{Array.from({ length: 8 }, (_, i) => <PhoneCardSkeleton key={i} />)}</PhoneGridLayout>;
    }
    if (isError && !data) return <ServerError />;

    const phones = data?.pages.flatMap(p => p.items) || [];
    const total = data?.pages[0]?.total ?? phones.length;

    if (phones.length === 0) {
        return (
            <div className='surface mx-auto max-w-lg px-6 py-14 text-center'>
                <span className='mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary'><HiOutlineSearch className='h-7 w-7' /></span>
                <h2 className='mt-4 text-xl font-bold'>{emptyTitle}</h2>
                <p className='mt-2 text-sm text-base-content/60'>{emptyText}</p>
            </div>
        );
    }

    return (
        <>
            <PhoneGridLayout>
                {phones.map((phone, i) => (
                    <div key={phone._id} className='animate-fade-up' style={{ animationDelay: `${(i % PAGE_SIZE) * 35}ms` }}>
                        <AllPhones phoneInfo={phone} promoteIcon={true} />
                    </div>
                ))}
                {isFetchingNextPage && Array.from({ length: 4 }, (_, i) => <PhoneCardSkeleton key={`s${i}`} />)}
            </PhoneGridLayout>
            <div ref={sentinel} className='h-px' />
            <div className='mt-10 text-center text-sm text-base-content/50' data-testid='grid-status'>
                {hasNextPage
                    ? <button type='button' onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className='btn btn-ghost btn-sm rounded-full'>
                        {isFetchingNextPage ? 'Loading more phones…' : 'Load more'}
                    </button>
                    : <span>You've seen all {total} {total === 1 ? 'phone' : 'phones'} ✨</span>}
                {isError && data && <p className='mt-2 text-error'>Couldn't load more phones. Scroll again to retry.</p>}
            </div>
        </>
    );
};

export default InfinitePhoneGrid;
