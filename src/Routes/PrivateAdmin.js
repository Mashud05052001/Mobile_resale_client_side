import React, { useContext } from 'react';
import { AuthContext } from '../Context/UserContext';
import { useRole } from '../CustomHook/useRole';
import MobileLoading from '../Shared/Amination/MobileLoading';
import DeniedRedirect from './DeniedRedirect';

const PrivateAdmin = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const [role, isRoleLoading] = useRole(user?.email, user?.reloadUserInfo?.providerUserInfo[0]?.providerId);
    if (loading || (user && isRoleLoading)) {
        return <MobileLoading />
    }
    if (user && role === 'admin') {
        return children
    }
    return <DeniedRedirect signOut={Boolean(user)} messages={['We detect that you are not the admin of our website.', 'Please Join With Admin id to access this path']} />
};

export default PrivateAdmin;
