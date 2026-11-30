import React, { useState } from 'react';
import InfinitePhoneGrid from '../../../Shared/PhonesShow/InfinitePhoneGrid';
import SortBar from '../../../Shared/PhonesShow/SortBar';
import { useInfinitePhones } from '../../../CustomHook/useInfinitePhones';

// All phones, loaded 12 at a time as the user scrolls
const AllProducts = () => {
    const [sorting, setSorting] = useState('new');
    const query = useInfinitePhones({ path: '/allPhones', sort: sorting });
    return (
        <div>
            <SortBar title='All Products' total={query.data?.pages[0]?.total} sorting={sorting} onSort={setSorting} />
            <InfinitePhoneGrid query={query} />
        </div>
    );
};

export default AllProducts;
