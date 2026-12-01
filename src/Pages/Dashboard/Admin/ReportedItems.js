import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query'
import { RiDeleteBinLine } from 'react-icons/ri';
import Loading2 from '../../../Shared/Amination/Loading2';
import toast from 'react-hot-toast';
import MobileLoading from '../../../Shared/Amination/MobileLoading';

const ReportedItems = () => {
    const [items, setItems] = useState([]);
    const [itemsLoading, setItemsLoading] = useState(true);
    const [number, setNumber] = useState(1);
    useEffect(() => {
        fetch(`${process.env.REACT_APP_server_url}/allPhones?condition=report`, {
            headers: {
                authorization: `bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => res.json())
            .then(data => setItems(Array.isArray(data) ? data : []))
            .catch(() => setItems([]))
            .finally(() => setItemsLoading(false));
    }, [number])
    const handleDelete = (id, username) => {
        const confirm = window.confirm("Delete this reported phone? This removes the listing.");
        const url = `${process.env.REACT_APP_server_url}/allPhones?id=${id}`;
        if (confirm) {
            fetch(url, {
                method: "DELETE",
                headers: {
                    authorization: `bearer ${localStorage.getItem('token')}`
                }
            })
                .then(res => res.json())
                .then(data => {
                    console.log(data);
                    if (data.acknowledged) {
                        setNumber(number + 1);
                        toast.success(`You have seccessfully delete ${username}`);
                    }
                })
        }
    }

    return (
        <div>
            {
                itemsLoading ?
                    <MobileLoading />
                    :
                    <div className="surface overflow-x-auto p-2">
                        <table className="data-table">
                            <thead>
                                <tr >
                                    <td>No</td>
                                    <td>Image</td>
                                    <th>Name</th>
                                    <th>Price</th>
                                    <th>Report Count</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    items.map((item, i) =>
                                        <tr key={item?._id}>
                                            <td>{i + 1}</td>
                                            <td>
                                                <img src={item?.imageURL} alt="" className='h-14 w-14 rounded-xl bg-white object-contain p-1 ring-1 ring-base-300' />
                                            </td>
                                            <td>{item?.name}</td>
                                            <td>{item?.sellingPrice}/=</td>
                                            <td className='font-bold text-error'>{item?.report}</td>
                                            <td>
                                                <RiDeleteBinLine className='h-9 w-9 cursor-pointer rounded-full p-2 text-error transition hover:bg-error/10' onClick={() => handleDelete(item?._id, item?.name)} />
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

export default ReportedItems;