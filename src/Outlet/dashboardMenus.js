import {
    HiOutlineUsers, HiOutlineUserGroup, HiOutlineFlag, HiOutlinePlusCircle, HiOutlineCollection,
    HiOutlineCash, HiOutlineShoppingBag, HiOutlineHeart,
} from 'react-icons/hi';

// Dashboard links for each role
export const MENUS = {
    admin: [
        { to: '/dashboard/allSeller', label: 'All Seller', Icon: HiOutlineUsers },
        { to: '/dashboard/allBuyer', label: 'All Buyer', Icon: HiOutlineUserGroup },
        { to: '/dashboard/reportedItems', label: 'Reported Items', Icon: HiOutlineFlag },
    ],
    seller: [
        { to: '/dashboard/addProduct', label: 'Add A Products', Icon: HiOutlinePlusCircle },
        { to: '/dashboard/products', label: 'My Products', Icon: HiOutlineCollection },
        { to: '/dashboard/buyers', label: 'My Buyers', Icon: HiOutlineCash },
    ],
    buyer: [
        { to: '/dashboard/orders', label: 'My orders', Icon: HiOutlineShoppingBag },
        { to: '/dashboard/wishlist', label: 'My Wishlist', Icon: HiOutlineHeart },
    ],
};
