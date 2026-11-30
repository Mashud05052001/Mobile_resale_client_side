import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Context/UserContext';
import toast from 'react-hot-toast'
import Loading from '../../Shared/Amination/Loading';
import { useJwtToken } from '../../CustomHook/useJwtToken';
import Swal from 'sweetalert2';
import { HiOutlineMail, HiOutlineLockClosed } from 'react-icons/hi';


const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [forgetEmail, setForgetEmail] = useState('');
    const [fprgetEmailError, setForgetEmailError] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";
    const { login, resetPassword } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm();
    // working on jwt
    const [jwtTokenEmail, setJwtTokenEmail] = useState(null);
    const token = useJwtToken(jwtTokenEmail);
    // Navigate in an effect: doing it during render loops forever (React error #301)
    useEffect(() => {
        if (!token) return;
        setIsLoading(false);
        navigate(from, { replace: true });
    }, [token, from, navigate]);
    const onSubmit = (data) => {
        setError("");
        setIsLoading(true);
        login(data.email, data.password)
            .then(result => {
                toast.success('You have successfully login our website')
                setJwtTokenEmail(result.user.email);
            })
            .catch(error => {
                setError(error.message)
                console.log(error.message);
                if (error.message === "Firebase: Error (auth/user-not-found).") {
                    setError('User Not Found On This Email Account')
                }
                else if (error.message === "Firebase: Error (auth/wrong-password).") {
                    setError('Wrong Password')
                }
                else if (error.message === "Firebase: Access to this account has been temporarily disabled due to many failed login attempts. You can immediately restore it by resetting your password or you can try again later. (auth/too-many-requests).") {
                    setError('Your email is temporary blocked. Please try again after sometime or reset your password.');
                }
                setIsLoading(false);
            })
    }

    // console.log(forgetEmail.endsWith('.com'))
    const handleForget = event => {
        setForgetEmail(event.target.value);
    }
    const handleResetPassword = () => {

        resetPassword(forgetEmail)
            .then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Check Your Email Address To Reset Your Password',
                    showConfirmButton: false,
                    timer: 1500
                })
                setShowModal(false);
            })
            .catch(error => setForgetEmailError(error.code === 'auth/user-not-found' ? 'No account uses this email.' : error.message))
    }
    return (
        <div>
            <h1 className='text-2xl font-extrabold tracking-tight'>Welcome back 👋</h1>
            <p className='mt-1 text-sm text-base-content/60'>Log in to book phones, manage your listings and track orders.</p>
            <form onSubmit={handleSubmit(onSubmit)} className={`mt-6 space-y-4 transition ${isLoading ? 'pointer-events-none opacity-60' : ''}`}>
                <label className='block'>
                    <span className='field-label'>Email</span>
                    <span className='relative block'>
                        <HiOutlineMail className='pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-base-content/40' />
                        <input type="email" placeholder="you@example.com" className="field pl-11" required autoComplete='email'
                            {...register('email')}
                        />
                    </span>
                </label>
                <label className='block'>
                    <span className='flex items-center justify-between'>
                        <span className='field-label'>Password</span>
                        <button type='button' onClick={() => setShowModal(true)} className="mb-1.5 text-xs font-semibold text-primary hover:underline">Forgot password?</button>
                    </span>
                    <span className='relative block'>
                        <HiOutlineLockClosed className='pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-base-content/40' />
                        <input type={`${showPassword ? 'text' : 'password'}`} placeholder="Your password" className="field pl-11 pr-11" required autoComplete='current-password'
                            {...register('password')}
                        />
                        <button type='button' aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className='absolute right-3 top-1/2 -translate-y-1/2 p-1 text-base-content/50 hover:text-primary'
                            onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </span>
                </label>
                {error && <p className='rounded-xl bg-error/10 px-4 py-3 text-sm font-medium text-error'>{error}</p>}
                <button type="submit" className='btn-gradient h-12 w-full rounded-2xl text-base'>
                    {isLoading ? 'Logging in…' : 'Login Here'}
                </button>
            </form>
            {
                showModal &&
                <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4 backdrop-blur-sm" onClick={() => setShowModal(false)}>
                    <div className="surface relative w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
                        <button type='button' onClick={() => setShowModal(false)} className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3">✕</button>
                        <h3 className="text-lg font-bold">Reset your password</h3>
                        <p className='mt-1 text-sm text-base-content/60'>We'll email you a link to choose a new one.</p>
                        <input type="email" placeholder='you@example.com' className='field mt-5'
                            onChange={handleForget}
                        />
                        {fprgetEmailError && <p className='mt-2 text-sm text-error'>{fprgetEmailError}</p>}
                        <button onClick={handleResetPassword} className='btn btn-primary mt-5 w-full rounded-2xl'>Send reset link</button>
                    </div>
                </div>
            }
        </div>
    );
};

export default Login;