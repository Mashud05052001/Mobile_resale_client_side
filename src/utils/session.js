// Keeps the server login token (JWT, valid 1 day) fresh for a user who is signed in to Firebase.
// Firebase keeps people signed in for weeks, so without this the JWT expired after a day and
// every dashboard request failed until the user logged out and in again (#10).
export const refreshSession = async firebaseUser => {
    const idToken = await firebaseUser.getIdToken();
    const res = await fetch(`${process.env.REACT_APP_server_url}/jwt?email=${encodeURIComponent(firebaseUser.email)}`, {
        headers: { authorization: `bearer ${idToken}` },
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 403) return { blocked: true, message: data?.message };
    if (!data?.token) return { ok: false };
    localStorage.setItem('token', data.token);

    // Remember the user's database id if we don't have it yet
    if (!localStorage.getItem('secretCode')) {
        const providerId = firebaseUser.providerData[0]?.providerId;
        const userRes = await fetch(`${process.env.REACT_APP_server_url}/users?email=${encodeURIComponent(firebaseUser.email)}&joinfrom=${providerId}`, {
            headers: { authorization: `bearer ${data.token}` },
        });
        const dbUser = await userRes.json().catch(() => ({}));
        if (dbUser?._id) localStorage.setItem('secretCode', dbUser._id);
    }
    return { ok: true };
};
