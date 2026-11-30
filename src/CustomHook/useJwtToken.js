import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import app from "../Firebase/firebase.init";

// Exchanges the signed-in Firebase user for the server's JWT, then stores the user's DB id
export const useJwtToken = email => {
    const [jwtToken, setJwtToken] = useState('');
    useEffect(() => {
        if (!email) return;
        const run = async () => {
            const currentUser = getAuth(app).currentUser;
            if (!currentUser) return;
            // Proves to the server that we really are signed in as this email
            const idToken = await currentUser.getIdToken();
            const res = await fetch(`${process.env.REACT_APP_server_url}/jwt?email=${encodeURIComponent(email)}`, {
                headers: { authorization: `bearer ${idToken}` }
            });
            const data = await res.json();
            if (!data?.token) return;
            localStorage.setItem('token', data.token);

            const providerId = currentUser.providerData[0]?.providerId;
            const findUser = async () => {
                const userRes = await fetch(`${process.env.REACT_APP_server_url}/users?email=${encodeURIComponent(currentUser.email)}&joinfrom=${providerId}`, {
                    headers: { authorization: `bearer ${data.token}` }
                });
                return userRes.json();
            };
            let dbUser = await findUser();
            if (!dbUser?._id) {
                // Signed in to Firebase but never saved to our database (e.g. sign-up was interrupted)
                await fetch(`${process.env.REACT_APP_server_url}/users`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: currentUser.displayName || currentUser.email.split('@')[0],
                        email: currentUser.email,
                        image: currentUser.photoURL || '',
                        role: 'buyer',
                        joinFrom: providerId,
                    }),
                });
                dbUser = await findUser();
            }
            if (dbUser?._id) localStorage.setItem('secretCode', dbUser._id);
            setJwtToken(data.token);
        };
        run().catch(err => console.error('Could not get a session token', err));
    }, [email])
    return jwtToken;
}
