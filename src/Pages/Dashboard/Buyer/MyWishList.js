import { useQuery } from '@tanstack/react-query';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../../Context/UserContext';
import { useAuser } from '../../../CustomHook/useAuser'
import Loading2 from '../../../Shared/Amination/Loading2';
import { RiDeleteBinLine } from 'react-icons/ri';
import Swal from 'sweetalert2';
import MobileLoading from '../../../Shared/Amination/MobileLoading';
import { taka } from '../../../utils/format';
import Payment from '../Payment';


const MyWishList = () => {
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [passedInfoToModal, setPassedInfoToModal] = useState({});
    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: 'btn btn-success text-white',
            cancelButton: 'btn btn-danger text-white'
        },
        buttonsStyling: false
    })

    const [allWiseList, setAllWiseList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [reloadUseEffect, setReloadUseeffect] = useState(false);
    useEffect(() => {
        // fetch(`${process.env.REACT_APP_server_url}/wiseList?id=${userInfo?._id}`, {
        fetch(`${process.env.REACT_APP_server_url}/wiseList?id=${localStorage.getItem('secretCode')}`, {
            headers: {
                authorization: `bearer ${localStorage.getItem('token')}`
            }
        })
            .then(res => res.json())
            .then(data => setAllWiseList(Array.isArray(data) ? data : []))
            .catch(() => setAllWiseList([]))
            .finally(() => setIsLoading(false));

    }, [reloadUseEffect])
    const wisesCount = allWiseList.length;
    const handleStatusChange = (info) => {
        setPassedInfoToModal(info);
        setShowPaymentModal(true);
    }
    const handleDelete = (itemId, itemName) => {
        swalWithBootstrapButtons.fire({
            title: `Are you sure to delete this ${itemName} order?`,
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            // cancelButtonText: 'No, cancel!',
            reverseButtons: true
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`${process.env.REACT_APP_server_url}/wiseList?id=${itemId}`, {
                    method: "DELETE",
                    headers: {
                        authorization: `bearer ${localStorage.getItem('token')}`
                    }
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.acknowledged) {
                            setReloadUseeffect(!reloadUseEffect);
                            swalWithBootstrapButtons.fire(
                                'Deleted!',
                                'Your file has been deleted.',
                                'success'
                            )
                        }
                    })
            }
        })
    }
    return (
        <div>
            {
                isLoading ?
                    <MobileLoading />
                    :
                    <>
                        {
                            wisesCount === 0 ?
                                <p className='surface mx-auto mt-2 max-w-xl px-8 py-14 text-center text-lg font-semibold text-base-content/60'>
                                    There are no orders available in your order section
                                </p>
                                :
                                <div className="surface overflow-x-auto p-2">
                                    <table className="data-table">
                                        <thead>
                                            <tr >
                                                <th>No</th>
                                                <th>Phone</th>
                                                <th>Price</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                allWiseList.map((item, i) =>
                                                    <tr key={item?._id}>
                                                        <th>{i + 1}</th>
                                                        <td>{item?.phone}</td>
                                                        <td className="font-semibold">{taka(item?.price)}</td>
                                                        {
                                                            item?.soldStatus ?
                                                                <td><span className='inline-flex items-center gap-1 rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success'>✓ Purchased</span></td>
                                                                :
                                                            item?.unavailable ?
                                                                <td><span className='inline-flex rounded-full bg-base-300 px-3 py-1 text-xs font-bold text-base-content/60' title='Another buyer purchased this phone first'>Sold to another buyer</span></td>
                                                                :
                                                                <td>

                                                                    <label htmlFor="payment-modal" className='btn btn-xs btn-primary rounded-full px-3'
                                                                        onClick={() => handleStatusChange(item)}>
                                                                        Purchased Now
                                                                    </label>
                                                                </td>
                                                        }
                                                        <td>
                                                            <RiDeleteBinLine className='h-9 w-9 cursor-pointer rounded-full p-2 text-error transition hover:bg-error/10' onClick={() => handleDelete(item?._id, item?.phone)} />
                                                        </td>
                                                    </tr>)
                                            }
                                        </tbody>
                                    </table>
                                </div>
                        }
                    </>
            }
            {
                showPaymentModal &&
                <Payment info={passedInfoToModal} wiseList={true} />
            }
        </div>
    );
};

export default MyWishList;