import React, { useContext, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../Context/UserContext';

// Sends the user to login with a message. Toasts and logout run in an effect:
// doing them during render updates other components mid-render (React warning).
const DeniedRedirect = ({ messages = [], signOut = false }) => {
    const { logout } = useContext(AuthContext);
    const location = useLocation();
    useEffect(() => {
        messages.forEach(m => toast.error(m, { id: m }));
        if (signOut) logout().catch(err => console.log(err));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return <Navigate to='/authentications/login' state={{ from: location }} replace />;
};

export default DeniedRedirect;
