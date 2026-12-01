import { useQuery } from '@tanstack/react-query';
import React, { useContext, useState } from 'react';
import { AuthContext } from '../../../Context/UserContext';
import { useAuser } from '../../../CustomHook/useAuser';
import { RiDeleteBinLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import Loading2 from '../../../Shared/Amination/Loading2';
import Swal from 'sweetalert2';
import MobileLoading from '../../../Shared/Amination/MobileLoading';
import { listedAt } from '../../../utils/format';

const MyProducts = () => {
    const [deleteLoading, setDeleteLoading] = useState(false);
    const url = `${process.env.REACT_APP_server_url}/allPhones?id=${localStorage.getItem('secretCode')}`;
    const { data: AllProducts = [], isLoading, refetch } = useQuery({
        queryKey: ['users'],
        queryFn: () => fetch(url, {
            headers: {
                authorization: `bearer ${localStorage.getItem('token')}`
            }
        }).then(res => res.json()).then(data => Array.isArray(data) ? data : [])
    })
    // console.log(AllProducts);
    const handleDelete = id => {
        Swal.fire({
            title: 'Do you really want to delete this item?',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                setDeleteLoading(true);
                const url = `${process.env.REACT_APP_server_url}/allPhones?id=${id}`;
                console.log(url)
                fetch(url, {
                    method: "DELETE",
                    headers: {
                        authorization: `bearer ${localStorage.getItem('token')}`
                    }
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.acknowledged) {
                            refetch();
                            setDeleteLoading(false);
                            toast.success(`You have seccessfully delete this product`);
                        }
                    })
            }
        })
    }
    const handlePromot = id => {
        Swal.fire({
            title: 'Do you really want to promot this item?',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK',
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`${process.env.REACT_APP_server_url}/allPhones?promot=${id}`, {
                    method: "PATCH",
                    headers: {
                        authorization: `bearer ${localStorage.getItem('token')}`
                    }
                })
                    .then(res => res.json())
                    .then(result => {
                        if (result.acknowledged) {
                            toast.success('You have successfully promot an item')
                            refetch();
                        }
                        else {
                            toast.error(result?.message || 'Could not promote this item.');
                        }
                    })
                    .catch(() => toast.error('Could not promote this item.'))
            }
        })
    }
    return (
        <div>
            {
                (isLoading || deleteLoading) &&
                <div >
                    <MobileLoading />
                </div>

            }
            <div className={`surface overflow-x-auto w-full p-2 transition ${isLoading || deleteLoading ? 'opacity-40' : ''}`}>
                <table className="data-table">
                    {/* <!-- head --> */}
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Upload Date</th>
                            <th>Upload Time</th>
                            <th>Status</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            AllProducts.map((product, i) =>
                                <tr key={i}>
                                    <td>{i + 1}</td>
                                    <td>

                                        <div className="avatar">
                                            <div className="h-14 w-14 rounded-xl bg-white p-1 ring-1 ring-base-300">
                                                <img src={product?.imageURL} alt='' />
                                            </div>
                                        </div>

                                    </td>
                                    <td>
                                        {product?.name}
                                    </td>
                                    <td>{listedAt(product).date}</td>
                                    <td>{listedAt(product).time}</td>
                                    <td>
                                        {
                                            product?.soldStatus ?
                                                <span className='inline-flex rounded-full bg-error/15 px-3 py-1 text-xs font-bold text-error'>Sold</span>
                                                :
                                            product?.promoteStatus ?
                                                <span className='inline-flex rounded-full bg-secondary/20 px-3 py-1 text-xs font-bold text-secondary'>★ Promoted</span>
                                                :
                                                <button className='btn btn-xs btn-primary rounded-full px-3' onClick={() => handlePromot(product._id)}>
                                                    Promote Now
                                                </button>
                                        }
                                    </td>
                                    <th>

                                        <RiDeleteBinLine className='h-9 w-9 cursor-pointer rounded-full p-2 text-error transition hover:bg-error/10' onClick={() => handleDelete(product._id)} />

                                    </th>
                                </tr>
                            )
                        }



                    </tbody>


                </table>
            </div>
        </div>
    );
};

export default MyProducts;