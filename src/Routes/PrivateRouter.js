import React, { useContext } from 'react';
import { AuthContext } from '../Context/UserContext';
import MobileLoading from '../Shared/Amination/MobileLoading';
import DeniedRedirect from './DeniedRedirect';

const PrivateRouter = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    if (loading) {
        return <MobileLoading />
    }
    if (user) {
        return children
    }
    return <DeniedRedirect messages={['First you have to login or register our website to get access this path.']} />
};

export default PrivateRouter;
