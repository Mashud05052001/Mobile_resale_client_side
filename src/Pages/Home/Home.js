import { useQueries } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import AdvertisedItems from './AdvertisedItem/AdvertisedItems';
import ComplainSection from './ComplainSection';
import FaqSection from './FaqSection';
import HomeBanner from './HomeBanner/HomeBanner';
import HomeCategories from './HomeCategories.js/HomeCategories';
import LatestPhones from './LatestPhones';
import HowItWorks from './HowItWorks';
import ServerError from '../../Shared/ServerError/ServerError';

const get = path => axios.get(`${process.env.REACT_APP_server_url}${path}`).then(res => res.data);

const Home = () => {
    const [categories, allPromotePhone, latest, stats] = useQueries({
        queries: [
            { queryKey: ['categories'], queryFn: () => get('/categories'), retry: 1, staleTime: 10 * 60 * 1000 },
            { queryKey: ['allPhones', 'promoted'], queryFn: () => get('/allPhones?need=promoteItems'), retry: 1 },
            { queryKey: ['phones', 'latest'], queryFn: () => get('/allPhones?page=1&limit=8&sort=new'), retry: 1 },
            { queryKey: ['stats'], queryFn: () => get('/stats'), retry: 1 },
        ],
    });
    const failed = categories.isError || allPromotePhone.isError;

    return (
        <div>
            <HomeBanner stats={stats.data} />
            <div className='mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8'>
                {failed && <ServerError />}
                <HomeCategories categories={Array.isArray(categories?.data) ? categories.data : []} loading={categories.isLoading} />
                <AdvertisedItems allPromotePhone={Array.isArray(allPromotePhone?.data) ? allPromotePhone.data : []} loading={allPromotePhone.isLoading} />
                <LatestPhones phones={latest.data?.items || []} loading={latest.isLoading} />
                <HowItWorks />
                <FaqSection />
                <ComplainSection />
            </div>
        </div>
    );
};

export default Home;
