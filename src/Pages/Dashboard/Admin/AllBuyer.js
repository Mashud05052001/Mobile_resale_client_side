import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query'
import { RiDeleteBinLine } from 'react-icons/ri';
import Loading2 from '../../../Shared/Amination/Loading2';
import toast from 'react-hot-toast';
import MobileLoading from '../../../Shared/Amination/MobileLoading';

const AllBuyer = () => {
    const [allBuyer, setAllBuyer] = useState([]);
    const [buyerLoading, setBuyerLoading] = useState(true);
    useEffect(() => {
        fetch(`${process.env.REACT_APP_server_url}/users?need=buyer`, {
            headers: {
                authorization: `bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => res.json())
            .then(data => setAllBuyer(Array.isArray(data) ? data : []))
            .catch(() => setAllBuyer([]))
            .finally(() => setBuyerLoading(false));
    }, [])
    const handleDelete = (id, username) => {
        const confirm = window.confirm("Delete this buyer? Their unpaid bookings and wishlist are removed and the email can no longer sign in.");
        const url = `${process.env.REACT_APP_server_url}/users?id=${id}`;
        if (confirm) {
            fetch(url, {
                method: "DELETE",
                headers: {
                    authorization: `bearer ${localStorage.getItem('token')}`
                }
            })
                .then(res => res.json())
                .then(data => {
                    if (data.acknowledged) {
                        toast.success(`You have seccessfully delete ${username}`);
                        // the list is local state, so drop the deleted buyer from it
                        setAllBuyer(buyers => buyers.filter(buyer => buyer._id !== id));
                    }
                    else {
                        toast.error(data?.message || `Could not delete ${username}`);
                    }
                })
                .catch(() => toast.error(`Could not delete ${username}`))
        }
    }

    return (
        <div>
            {
                buyerLoading ?
                    <MobileLoading />
                    :
                    <div className="surface overflow-x-auto p-2">
                        <table className="data-table">
                            <thead>
                                <tr >
                                    <td>No</td>
                                    <th>Name</th>
                                    <th>E-Mail</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    allBuyer.map((buyer, i) =>
                                        <tr key={buyer?._id}>
                                            <td>{i + 1}</td>
                                            <td>{buyer?.name}</td>
                                            <td>
                                                {buyer?.email ? buyer?.email : "null"}
                                            </td>
                                            <td>
                                                <RiDeleteBinLine className='h-9 w-9 cursor-pointer rounded-full p-2 text-error transition hover:bg-error/10' onClick={() => handleDelete(buyer?._id, buyer?.name)} />
                                            </td>
                                        </tr>)
                                }
                            </tbody>
                        </table>
                    </div>
            }
        </div>
    );
};

export default AllBuyer;