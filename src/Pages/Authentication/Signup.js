import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { BsInfoLg } from 'react-icons/bs';
import { AuthContext } from '../../Context/UserContext';
import toast from 'react-hot-toast'
import './signup.css';
import Loading from '../../Shared/Amination/Loading';
import { useLocation, useNavigate } from 'react-router-dom';
import { useJwtToken } from '../../CustomHook/useJwtToken';
import Swal from 'sweetalert2';
import Loading2 from '../../Shared/Amination/Loading2';
import { uploadImage } from '../../utils/uploadImage';
import { HiOutlineShoppingBag, HiOutlineTag } from 'react-icons/hi';

const Signup = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { user, signup, updateUser } = useContext(AuthContext);
    const [isLoading, setIsLoading] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";
    const [jwtTokenEmail, setJwtTokenEmail] = useState(null);
    const token = useJwtToken(jwtTokenEmail);
    // Navigate in an effect: doing it during render loops forever (React error #301)
    useEffect(() => {
        if (!token) return;
        setIsLoading(false);
        navigate(from, { replace: true });
    }, [token, from, navigate]);
    const showPasswordInformation = () => {
        Swal.fire({
            title: 'Setting Password Conditions',
            html:
                '<ul> <li>Password & Confirm Password must be same.<li>Password Length Must be between (8-30) characters.</li><li>Password should be contain atleast 1 uppercase alphabet, 1 number & 1 special symbol</li></ul>',
            showClass: {
                popup: ''
            },
            hideClass: {
                popup: ''
            }
        })
    }
    const onSubmit = data => {
        const img = data.img?.[0];
        setError('');

        if (data.password !== data.confirmPassword) { setError('Password Doesn\'t Matched'); return; }
        if (data.password.length < 8 || data.password.length > 30) { setError('Password length must be 8-30 alphabet'); return; }
        if (!/(?=.*?[A-Z])/.test(data.password)) { setError('Password must have 1 UpperCase Word'); return; }
        if (!/(?=.*?[0-9])/.test(data.password)) { setError('Password must have 1 Digit'); return; }
        if (!/(?=.*?[#?!@$%^&*-])/.test(data.password)) { setError('Password must have 1 spacial character'); return; }
        setIsLoading(true);

        // signup now
        signup(data.email, data.password)
            .then(async result => {
                if (!result?.user) return;
                // A failed photo upload shouldn't block the account; the user just has no photo
                let image = '';
                try { image = await uploadImage(img); }
                catch (uploadError) { toast.error(`Profile photo not saved: ${uploadError.message}`); }
                try { await updateUser(data.name, image || null); }
                catch (updateError) { console.log('updateUserError', updateError); }
                addUserToDB(image);
            })
            .catch(error => {
                if (error.code === "auth/email-already-in-use") {
                    setError("This Email has already used before. Try to login or forget password")
                }
                else {
                    setError(error.message);
                }
                setIsLoading(false);
            })

        const addUserToDB = (image) => {
            const userInfo = {
                name: data?.name,
                email: data?.email,
                image: image,
                role: data?.role,
                joinFrom: "password",
            }
            fetch(`${process.env.REACT_APP_server_url}/users`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userInfo)
            })
                .then(res => res.json())
                .then(data => {
                    if (data?.result?.acknowledged || data?.message === 'Users Already Added') {
                        toast.success('You Have successfully SignUp')
                        setJwtTokenEmail(data.email);
                    }
                    else {
                        setError(data?.message || 'Could not save your account. Please try again.');
                        setIsLoading(false);
                    }
                })
                .catch(() => {
                    setError('Could not reach the server. Please try again.');
                    setIsLoading(false);
                })
        }



    }
    return (
        <div>
            <h1 className='text-2xl font-extrabold tracking-tight'>Create your account</h1>
            <p className='mt-1 text-sm text-base-content/60'>Join as a buyer to shop, or as a seller to list your phones.</p>
            <form onSubmit={handleSubmit(onSubmit)} className={`mt-6 space-y-4 transition ${isLoading ? 'pointer-events-none opacity-60' : ''}`}>
                <fieldset>
                    <legend className='field-label'>I want to</legend>
                    <div className='grid grid-cols-2 gap-3'>
                        {[['buyer', 'Buy phones', HiOutlineShoppingBag], ['seller', 'Sell phones', HiOutlineTag]].map(([value, label, Icon]) => (
                            <label key={value} className='cursor-pointer'>
                                <input type='radio' value={value} className='peer sr-only' defaultChecked={value === 'buyer'} {...register('role')} required />
                                <span className='flex items-center gap-3 rounded-2xl border-2 border-base-300 bg-base-100 p-3.5 font-semibold transition peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary peer-focus-visible:ring-4 peer-focus-visible:ring-primary/20'>
                                    <Icon className='h-5 w-5' /> {label}
                                </span>
                            </label>
                        ))}
                    </div>
                </fieldset>
                <div className='grid gap-4 sm:grid-cols-2'>
                    <label className='block'>
                        <span className='field-label'>Full name</span>
                        <input type="text" placeholder="Your name" className="field" required autoComplete='name'
                            {...register('name')}
                        />
                    </label>
                    <label className='block'>
                        <span className='field-label'>Email</span>
                        <input type="email" placeholder="you@example.com" className="field" required autoComplete='email'
                            {...register('email')}
                        />
                    </label>
                    <label className='block'>
                        <span className='field-label flex items-center gap-1'>Password
                            <button type='button' onClick={showPasswordInformation} aria-label='Password rules' className='grid h-4 w-4 place-items-center rounded-full bg-primary/15 text-primary'><BsInfoLg className='h-2.5 w-2.5' /></button>
                        </span>
                        <input type={`${showPassword ? 'text' : 'password'}`} placeholder="8+ characters" className="field" required autoComplete='new-password'
                            {...register('password')}
                        />
                    </label>
                    <label className='block'>
                        <span className='field-label'>Confirm password</span>
                        <span className='relative block'>
                            <input type={`${showPassword ? 'text' : 'password'}`} placeholder="Repeat password" className="field pr-11" required autoComplete='new-password'
                                {...register('confirmPassword')}
                            />
                            <button type='button' aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                                className='absolute right-3 top-1/2 -translate-y-1/2 p-1 text-base-content/50 hover:text-primary'
                                onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </span>
                    </label>
                </div>
                <p className='text-xs text-base-content/50'>Use 8–30 characters with an uppercase letter, a number and a symbol (#?!@$%^&*-).</p>
                <label className='block'>
                    <span className='field-label'>Profile picture</span>
                    <input type="file" accept='image/*' required
                        className='file-input file-input-bordered w-full border-base-300 bg-base-100 file:border-0 file:bg-primary/10 file:text-primary'
                        {...register('img')}
                    />
                </label>
                {error && <p className='rounded-xl bg-error/10 px-4 py-3 text-sm font-medium text-error'>{error}</p>}
                <button type="submit" className='btn-gradient h-12 w-full rounded-2xl text-base'>
                    {isLoading ? 'Creating your account…' : 'Sign Up Here'}
                </button>
            </form>
        </div>
    );
};

export default Signup;