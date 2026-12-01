import React, { useContext, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import googleIcon from '../media/Images/Icon/google.png'
import githubIcon from '../media/Images/Icon/github.png'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../Shared/Navbar/Navbar';
import { AuthContext } from '../Context/UserContext';
import Loading from '../Shared/Amination/Loading';
import { useJwtToken } from '../CustomHook/useJwtToken';
import toast from 'react-hot-toast';
import { HiCheck } from 'react-icons/hi';
import bannerImg from '../media/Images/Pictures/HomeBanner.png';
import { saveUser } from '../utils/saveUser';

const Authentications = () => {
    const [error, setError] = useState('');
    const [jwtTokenEmail, setJwtTokenEmail] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";
    const { googleJoin, githubJoin, user, loading } = useContext(AuthContext);
    // Already signed in when the page opened? Go to the dashboard. Checked once, so a
    // sign-up or login happening on this page is never interrupted.
    const arrivalChecked = useRef(false);
    useEffect(() => {
        if (loading || arrivalChecked.current) return;
        arrivalChecked.current = true;
        if (user && localStorage.getItem('token')) navigate('/dashboard', { replace: true });
    }, [loading, user, navigate]);
    const token = useJwtToken(jwtTokenEmail);
    // Navigate in an effect: doing it during render loops forever (React error #301)
    useEffect(() => {
        if (!token) return;
        toast.success('You have successfully logged in');
        navigate(from, { replace: true });
    }, [token, from, navigate]);

    // userinfo added while login vie google and github
    const addUserToDB = (user, from) => {
        const userInfo = {
            name: user?.displayName,
            email: user?.email,
            image: user?.photoURL,
            role: 'buyer',
            joinFrom: from
        }
        return saveUser(userInfo).then(res => res.json())
    }
    // Save the user first, then get the session token (which looks the saved user up)
    const finishSocialJoin = data => {
        const user = data?.user;
        if (!user) return;
        if (!user.email) {
            toast.error('Your account has no public email address. Please use another sign-in method.');
            return;
        }
        addUserToDB(user, user.providerData[0]?.providerId)
            .catch(error => console.log(error.message))
            .finally(() => setJwtTokenEmail(user.email));
    }
    const showJoinError = error => {
        console.log(error.message);
        if (error.code === 'auth/account-exists-with-different-credential') {
            toast.error('This email is already registered with another sign-in method. Please use that one.');
        }
        else if (error.code !== 'auth/popup-closed-by-user' && error.code !== 'auth/cancelled-popup-request') {
            toast.error(error.message);
        }
    }
    const handleGoogle = event => {
        event.preventDefault();
        googleJoin().then(finishSocialJoin).catch(showJoinError)
    }
    const handleGithub = event => {
        event.preventDefault();
        githubJoin().then(finishSocialJoin).catch(showJoinError)
    }
    return (
        <section className='min-h-screen'>
            <Navbar />
            <div className='mx-auto grid max-w-6xl items-stretch gap-8 px-4 pb-20 pt-6 sm:px-6 lg:grid-cols-2 lg:px-8'>
                {/* Brand panel */}
                <div className='relative hidden overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-violet-600 to-fuchsia-600 p-10 text-white shadow-lift lg:flex lg:flex-col'>
                    <div className='absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl' aria-hidden='true' />
                    <div className='absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-secondary/30 blur-3xl' aria-hidden='true' />
                    <p className='relative text-sm font-bold uppercase tracking-wider text-white/70'>Mobile Vend</p>
                    <h2 className='relative mt-3 text-4xl font-extrabold leading-tight'>Your next phone is already waiting.</h2>
                    <ul className='relative mt-8 space-y-4'>
                        {['Verified sellers you can trust', 'Real condition and usage on every listing', 'Book, pay and track orders in one place'].map(t => (
                            <li key={t} className='flex items-center gap-3 font-medium'>
                                <span className='grid h-7 w-7 place-items-center rounded-full bg-white/20'><HiCheck className='h-4 w-4' /></span>{t}
                            </li>
                        ))}
                    </ul>
                    <img src={bannerImg} alt='' className='relative mx-auto mt-auto max-h-72 animate-float drop-shadow-2xl' />
                </div>

                {/* Form card */}
                <div className='surface p-6 sm:p-10'>
                    <div className='mb-8 grid grid-cols-2 rounded-2xl bg-base-200 p-1 text-sm font-bold'>
                        <NavLink to='/authentications/login'
                            className={({ isActive }) => `rounded-xl py-2.5 text-center transition ${isActive ? 'bg-base-100 text-primary shadow-soft' : 'text-base-content/60 hover:text-base-content'}`}>
                            Login
                        </NavLink>
                        <NavLink to='/authentications/signup'
                            className={({ isActive }) => `rounded-xl py-2.5 text-center transition ${isActive ? 'bg-base-100 text-primary shadow-soft' : 'text-base-content/60 hover:text-base-content'}`}>
                            Sign Up
                        </NavLink>
                    </div>
                    <Outlet />
                    <div className="divider my-7 text-xs font-semibold uppercase tracking-wider text-base-content/40">or continue with</div>
                    <div className='grid grid-cols-2 gap-3'>
                        <button type="button"
                            className='btn h-12 rounded-2xl border-base-300 bg-base-100 font-semibold text-base-content hover:border-primary hover:bg-base-100'
                            onClick={handleGoogle}
                        >
                            <img src={googleIcon} alt="" className='mr-2 h-5 w-5' />
                            Google
                        </button>
                        <button type="button"
                            className='btn h-12 rounded-2xl border-base-300 bg-base-100 font-semibold text-base-content hover:border-primary hover:bg-base-100'
                            onClick={handleGithub}
                        >
                            <img src={githubIcon} alt="" className='mr-2 h-5 w-5 rounded-full bg-white' />
                            Github
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Authentications;