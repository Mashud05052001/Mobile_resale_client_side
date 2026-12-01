import React, { useContext } from 'react';
import { AuthContext } from '../Context/UserContext';
import { useRole } from '../CustomHook/useRole';
import MobileLoading from '../Shared/Amination/MobileLoading';
import DeniedRedirect from './DeniedRedirect';
import RoleRequired from './RoleRequired';

const PrivateAdmin = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const [role, isRoleLoading] = useRole(user?.email, user?.providerData[0]?.providerId);
    if (loading || (user && isRoleLoading)) {
        return <MobileLoading />
    }
    if (user && role === 'admin') {
        return children
    }
    if (user) return <RoleRequired need='admin' role={role} />
    return <DeniedRedirect messages={['Please log in with an admin account.']} />
};

export default PrivateAdmin;
