import React, { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import InfinitePhoneGrid from '../../../Shared/PhonesShow/InfinitePhoneGrid';
import SortBar from '../../../Shared/PhonesShow/SortBar';
import { useInfinitePhones } from '../../../CustomHook/useInfinitePhones';
import { useCategories } from '../../../Outlet/Categories';

// One brand's phones, loaded 12 at a time as the user scrolls
const SingleCategoryAllAdds = () => {
    const { id } = useParams();
    const [params] = useSearchParams();
    const { data: categories = [] } = useCategories();
    const brand = categories.find(c => c._id === id)?.name || params.get('name') || 'This brand';
    const [sorting, setSorting] = useState('new');
    const query = useInfinitePhones({ path: `/singleCategory/${id}`, sort: sorting, auth: true });
    return (
        <div>
            <SortBar title={`${brand} phones`} total={query.data?.pages[0]?.total} sorting={sorting} onSort={setSorting} />
            <InfinitePhoneGrid
                query={query}
                emptyTitle={`There are no phone available in ${brand} brand`}
                emptyText='Sellers haven’t listed any of these yet. Try another brand or check back soon.' />
        </div>
    );
};

export default SingleCategoryAllAdds;
