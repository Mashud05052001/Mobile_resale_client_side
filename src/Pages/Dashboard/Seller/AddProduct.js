import { format } from 'date-fns/esm';
import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../Context/UserContext';
import { useAuser } from '../../../CustomHook/useAuser';
import Loading2 from '../../../Shared/Amination/Loading2';
import MobileLoading from '../../../Shared/Amination/MobileLoading';
import { uploadImage } from '../../../utils/uploadImage';
import { Field, FormCard } from '../../../Shared/Form/FormParts';

const AddProduct = () => {
    const { user } = useContext(AuthContext);
    const [userInfo, setUserInfo] = useState(null);
    const navigate = useNavigate();
    // console.log(user?.email, user?.providerData[0]?.providerId);
    const sellerInfo = useAuser(user?.email, user?.providerData[0]?.providerId)
    // console.log(sellerInfo)
    const area = ['Bagerhat', 'Bandarban', 'Barguna', 'Barisal', 'Bhola', 'Bogra', 'Brahmanbaria', 'Chandpur', 'Chottogram', 'Chuadanga', 'Comilla', "Cox's Bazar", 'Dhaka', 'Dinajpur', 'Faridpur', 'Feni', 'Gaibandha', 'Gazipur', 'Gopalganj', 'Habiganj', 'Jamalpur', 'Jessore', 'Jhalokati', 'Jhenaidah', 'Joypurhat', 'Khulna', 'Kishoreganj', 'Kurigram', 'Kushtia', 'Lakshmipur', 'Lalmonirhat', 'Madaripur', 'Magura', 'Manikganj', 'Meherpur', 'Moulvibazar', 'Munshiganj', 'Mymensingh', 'Narail', 'Narayanganj', 'Narsingdi', 'Natore', 'Natore', 'Nawabganj', 'Nawabganj', 'Netrakona', 'Nilphamari', 'Noakhali ', 'Pabna', 'Panchagarh', 'Patuakhali', 'Pirojpur', 'Rajbari', 'Rajshahi', 'Rangamati', 'Rangpur', 'Satkhira', 'Shariatpur', 'Sherpur', 'Sirajganj', 'Sunamganj', 'Sylhet', 'Tangail', 'Thakurgaon'];
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [categories, setCategories] = useState([]);
    useEffect(() => {
        fetch(`${process.env.REACT_APP_server_url}/categories`)
            .then(res => res.json())
            .then(data => setCategories(Array.isArray(data) ? data : []))
            .catch(() => setError('Could not load the categories. Please try again later.'))
            .finally(() => setIsLoading(false));
    }, [])

    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = async data => {
        setError('');
        const modelCategoryInfo = categories.find(item => item.name === data.model)
        if (!modelCategoryInfo) {
            setError('Please select a valid brand.');
            return;
        }
        if (!sellerInfo?._id) {
            setError('Your seller profile is still loading. Please try again in a moment.');
            return;
        }
        setIsLoading(true);
        try {
            const image = await uploadImage(data.image?.[0]);
            delete data.image;
            data["imageURL"] = image;
            data["uploadDate"] = format(new Date(), "PPpp");
            data["sellerName"] = sellerInfo?.name;
            data["sellerDbId"] = sellerInfo?._id;
            data['categoryId'] = modelCategoryInfo._id;
            data['report'] = "0";
            data['soldStatus'] = false;
            data['promoteStatus'] = false;
            const res = await fetch(`${process.env.REACT_APP_server_url}/allPhones`, {
                method: "POST",
                headers: {
                    authorization: `bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(res.status === 403 ? 'Only sellers can add products.' : (body?.message || `Server responded ${res.status}`));
            }
            setIsLoading(false);
            toast.success('You have successfully add a products');
            navigate('/dashboard/products');
        }
        catch (err) {
            setError(err.message);
            setIsLoading(false);
        }
    }
    return (
        <div className='relative'>
            {
                isLoading &&
                <div className='absolute inset-0 z-10 grid place-items-start justify-center rounded-3xl bg-base-200/60 pt-24 backdrop-blur-sm'>
                    <MobileLoading label='Working on it…' />
                </div>
            }
            <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
                <FormCard step='1' title='The phone' text='What are you selling?'>
                    <Field label='Phone name' hint='Include storage, e.g. “Galaxy S10 128GB”'>
                        <input type="text" placeholder="e.g. iPhone 12 128GB" className="field" required {...register('name')} />
                    </Field>
                    <Field label='Brand'>
                        <select className="field-select" {...register('model')} required>
                            {categories.map((item, i) => <option key={i} value={item?.name}>{item?.name}</option>)}
                        </select>
                    </Field>
                    <Field label='Authenticity'>
                        <select className="field-select" {...register('status')} required>
                            <option value="Original">Original</option>
                            <option value="Copy">Copy</option>
                        </select>
                    </Field>
                    <Field label='Condition'>
                        <select className="field-select" {...register('condition')} required>
                            <option value="Almost New">Almost New</option>
                            <option value="Used - Like New">Used - Like New</option>
                            <option value="Used - No Other Problems">Used - No Other Problems</option>
                            <option value="Used - With Some Problems">Used - With Some Problems</option>
                        </select>
                    </Field>
                    <Field label='Photo' hint='A clear photo on a plain background sells fastest.' wide>
                        <input type="file" accept='image/*' required
                            className='file-input file-input-bordered w-full border-base-300 bg-base-100 file:border-0 file:bg-primary/10 file:text-primary'
                            {...register('image')} />
                    </Field>
                </FormCard>

                <FormCard step='2' title='Price & usage' text='Be honest — buyers trust accurate listings.'>
                    <Field label='Original purchase price (৳)'>
                        <input type="number" min="1" max="10000000" step="1" placeholder="e.g. 85000" className="field" required {...register('purchasedPrice')} />
                    </Field>
                    <Field label='Your selling price (৳)'>
                        <input type="number" min="1" max="10000000" step="1" placeholder="e.g. 52000" className="field" required {...register('sellingPrice')} />
                    </Field>
                    <Field label='Months used'>
                        <input type="number" min="0" max="240" step="1" placeholder="e.g. 14" className="field" required {...register('usingTime')} />
                    </Field>
                    <Field label='Reason for selling'>
                        <input type="text" placeholder="e.g. Upgraded to a new phone" className="field" required {...register('sellingReason')} />
                    </Field>
                    <Field label='Description' wide>
                        <textarea placeholder="Battery health, scratches, accessories included…" rows='4'
                            className='textarea textarea-bordered w-full border-base-300 bg-base-100 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15'
                            {...register('detailes')} />
                    </Field>
                </FormCard>

                <FormCard step='3' title='Location & contact' text='Where buyers can meet you.'>
                    <Field label='District'>
                        <select className="field-select" {...register('state')} required>
                            {area.map((item, i) => <option key={i} value={item}>{item}</option>)}
                        </select>
                    </Field>
                    <Field label='Area'>
                        <input type="text" placeholder="e.g. Mirpur 10" className="field" required {...register('area')} />
                    </Field>
                    <Field label='Seller name'>
                        <input type="text" className="field" required defaultValue={sellerInfo?.name} disabled />
                    </Field>
                    <Field label='Contact number'>
                        <input type="tel" inputMode="numeric" pattern="\+?[0-9]{8,15}" title="8 to 15 digits" placeholder="01XXXXXXXXX" className="field" required {...register('sellerNumber')} />
                    </Field>
                </FormCard>

                {error && <p className='rounded-xl bg-error/10 px-4 py-3 text-sm font-medium text-error'>Error: {error}</p>}
                <div className='flex justify-end'>
                    <button type="submit" className='btn-gradient h-12 rounded-2xl px-10 text-base'>
                        Add Phone
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;