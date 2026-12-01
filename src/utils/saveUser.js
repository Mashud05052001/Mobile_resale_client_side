import { getAuth } from 'firebase/auth';
import app from '../Firebase/firebase.init';

// Saves the signed-in user's profile to our database. The Firebase ID token proves
// to the server that the caller really owns this email (the server rejects it otherwise).
export const saveUser = async userInfo => {
    const currentUser = getAuth(app).currentUser;
    const idToken = currentUser ? await currentUser.getIdToken() : '';
    return fetch(`${process.env.REACT_APP_server_url}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            authorization: `bearer ${idToken}`,
        },
        body: JSON.stringify(userInfo),
    });
};
