import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query'
import { RiDeleteBinLine } from 'react-icons/ri';
import toast from 'react-hot-toast';
import Loading2 from '../../../Shared/Amination/Loading2';
import MobileLoading from '../../../Shared/Amination/MobileLoading';

const AllSeller = () => {
    // const [allSeller,setAllSeller] = useState([]);
    const { data: allSeller = [], isLoading, refetch } = useQuery({
        queryKey: ['users'],
        queryFn: () => fetch(`${process.env.REACT_APP_server_url}/users?need=seller`, {
            headers: {
                authorization: `bearer ${localStorage.getItem('token')}`
            }
        }).then(res => res.json()).then(data => Array.isArray(data) ? data : [])
    })
    const sellerCount = allSeller.length;
    const handleDelete = (id, userName) => {
        const confirm = window.confirm("Delete this seller? Their unsold listings are removed and the email can no longer sign in.");
        if (confirm) {
            const url = `${process.env.REACT_APP_server_url}/users?id=${id}`;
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
                        toast.success(`You have seccessfully delete ${userName}`);
                    }
                })

        }
    }
    const handleStatusChange = (id, userName) => {
        const confirm = window.confirm("Are you sure to update seller status?");
        if (confirm) {
            const url = `${process.env.REACT_APP_server_url}/users?id=${id}`;
            fetch(url, {
                method: "PUT",
                headers: {
                    authorization: `bearer ${localStorage.getItem('token')}`
                }
            })
                .then(res => res.json())
                .then(data => {
                    console.log(data)
                    if (data.acknowledged) {
                        refetch();
                        toast.success(`You have seccessfully change the status of the ${userName}`);
                    }
                })
        }
    }
    return (
        <div>
            {
                isLoading ?
                    <MobileLoading />
                    :
                    <>
                        {
                            sellerCount === 0 ?
                                <p className='surface mx-auto mt-2 max-w-xl px-8 py-14 text-center text-lg font-semibold text-base-content/60'>
                                    There are no seller available in your website
                                </p>
                                :
                                <div className="surface overflow-x-auto p-2">
                                    <table className="data-table">
                                        <thead>
                                            <tr >
                                                <th>No</th>
                                                <th>Name</th>
                                                <th>E-Mail</th>
                                                <th>Status</th>
                                                <th>Delete</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                allSeller.map((seller, i) =>
                                                    <tr key={seller?._id}>
                                                        <th>{i + 1}</th>
                                                        <td>{seller?.name}</td>
                                                        <td>{seller?.email}</td>
                                                        {
                                                            seller?.status ?
                                                                <td><span className='inline-flex items-center gap-1 rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success'>✓ Verified</span></td>
                                                                :
                                                                <td>
                                                                    <button className='btn btn-xs btn-primary rounded-full px-3'
                                                                        onClick={() => handleStatusChange(seller?._id, seller?.name)}>
                                                                        Verify Now
                                                                    </button>
                                                                </td>
                                                        }
                                                        <td>
                                                            <RiDeleteBinLine className='h-9 w-9 cursor-pointer rounded-full p-2 text-error transition hover:bg-error/10' onClick={() => handleDelete(seller?._id, seller?.name)} />
                                                        </td>
                                                    </tr>)
                                            }
                                        </tbody>
                                    </table>
                                </div>
                        }
                    </>
            }
        </div>
    );
};

export default AllSeller;