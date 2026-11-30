import React from 'react';
import AllPhones, { PhoneCardSkeleton } from '../../../Shared/PhonesShow/AllPhones';
import { PhoneGridLayout } from '../../../Shared/PhonesShow/InfinitePhoneGrid';
import SectionHeading from '../../../Shared/SectionHeading/SectionHeading';

// Phones that sellers have promoted
const AdvertisedItems = ({ allPromotePhone = [], loading }) => {
    if (!loading && allPromotePhone.length === 0) return null;
    return (
        <section className='relative'>
            <div className='absolute -inset-x-4 -inset-y-8 -z-10 rounded-[2.5rem] bg-gradient-to-br from-secondary/10 via-transparent to-primary/10 sm:-inset-x-8' aria-hidden='true' />
            <SectionHeading eyebrow='★ Featured' title='Top Products' text='Hand-picked listings promoted by our sellers.' linkTo='/categories' />
            <PhoneGridLayout>
                {loading
                    ? Array.from({ length: 4 }, (_, i) => <PhoneCardSkeleton key={i} />)
                    : allPromotePhone.slice(0, 8).map(phone => <AllPhones key={phone?._id} phoneInfo={phone} promoteIcon={false} />)}
            </PhoneGridLayout>
        </section>
    );
};

export default AdvertisedItems;
