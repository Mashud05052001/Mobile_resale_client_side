import React from 'react';
import AllPhones, { PhoneCardSkeleton } from '../../Shared/PhonesShow/AllPhones';
import { PhoneGridLayout } from '../../Shared/PhonesShow/InfinitePhoneGrid';
import SectionHeading from '../../Shared/SectionHeading/SectionHeading';

const LatestPhones = ({ phones = [], loading }) => {
    if (!loading && phones.length === 0) return null;
    return (
        <section>
            <SectionHeading eyebrow='Just listed' title='Fresh arrivals' text='The newest phones on Mobile Vend.' linkTo='/categories' linkLabel='Browse all phones' />
            <PhoneGridLayout>
                {loading
                    ? Array.from({ length: 8 }, (_, i) => <PhoneCardSkeleton key={i} />)
                    : phones.map(phone => <AllPhones key={phone._id} phoneInfo={phone} promoteIcon={true} />)}
            </PhoneGridLayout>
        </section>
    );
};

export default LatestPhones;
