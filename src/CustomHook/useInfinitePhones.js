import { useInfiniteQuery } from '@tanstack/react-query';

export const PAGE_SIZE = 12;

// Loads phones one page at a time from a paginated endpoint (/allPhones or /singleCategory/:id)
export const useInfinitePhones = ({ path, sort = 'new', auth = false, enabled = true }) =>
    useInfiniteQuery({
        queryKey: ['phones', path, sort],
        enabled,
        retry: 1,
        queryFn: async ({ pageParam = 1 }) => {
            const params = new URLSearchParams({ page: pageParam, limit: PAGE_SIZE, sort });
            const res = await fetch(`${process.env.REACT_APP_server_url}${path}?${params}`, {
                headers: auth ? { authorization: `bearer ${localStorage.getItem('token')}` } : {},
            });
            if (!res.ok) throw new Error(`Server responded ${res.status}`);
            const data = await res.json();
            if (!Array.isArray(data?.items)) throw new Error('Unexpected response from the server');
            return data;
        },
        getNextPageParam: last => (last.hasMore ? last.page + 1 : undefined),
    });
