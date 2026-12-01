import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, GithubAuthProvider, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import app from '../Firebase/firebase.init';
import toast from 'react-hot-toast';
import { refreshSession } from '../utils/session';

const auth = getAuth(app);
export const AuthContext = createContext();
const UserContext = ({ children }) => {
    const [user, setUser] = useState();
    // console.log(user);
    const [loading, setLoading] = useState(true);
    const googleProvider = new GoogleAuthProvider();
    const githubProvider = new GithubAuthProvider();
    // A failed or cancelled sign-in never fires onAuthStateChanged, so clear loading here
    const stopLoadingOnError = promise => promise.catch(error => { setLoading(false); throw error; });
    const signup = (email, password) => {
        setLoading(true);
        return stopLoadingOnError(createUserWithEmailAndPassword(auth, email, password));
    }
    const login = (email, password) => {
        setLoading(true);
        return stopLoadingOnError(signInWithEmailAndPassword(auth, email, password));
    }
    const updateUser = (name, image) => updateProfile(auth.currentUser, {
        displayName: name, photoURL: image
    })
    const googleJoin = () => {
        setLoading(true);
        return stopLoadingOnError(signInWithPopup(auth, googleProvider));
    }
    const githubJoin = () => {
        setLoading(true);
        return stopLoadingOnError(signInWithPopup(auth, githubProvider));
    }
    const resetPassword = (email) => sendPasswordResetEmail(auth, email);
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('secretCode');
        return signOut(auth);
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, async currentUser => {
            if (currentUser) {
                // Refresh the server token before the app uses it (it only lasts a day)
                const session = await refreshSession(currentUser).catch(() => ({ ok: false }));
                if (session.blocked) {
                    toast.error(session.message || 'This account has been removed.');
                    localStorage.removeItem('token');
                    localStorage.removeItem('secretCode');
                    await signOut(auth);
                    return;
                }
            }
            setUser(currentUser);
            setLoading(false);
        });
        return () => unSubscribe();
    }, []);

    // Also refresh every 6 hours for tabs that stay open for days
    useEffect(() => {
        if (!user) return;
        const timer = setInterval(() => refreshSession(user).catch(() => { }), 6 * 60 * 60 * 1000);
        return () => clearInterval(timer);
    }, [user]);

    const items = {
        user,
        setUser,
        loading,
        setLoading,
        signup,
        login,
        updateUser,
        googleJoin,
        githubJoin,
        resetPassword,
        logout
    }
    return (
        <div>
            <AuthContext.Provider value={items}>
                {children}
            </AuthContext.Provider>
        </div>
    );
};
export default UserContext;

