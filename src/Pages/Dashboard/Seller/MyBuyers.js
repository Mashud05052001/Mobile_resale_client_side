import React, { useEffect, useState } from 'react';
import MobileLoading from '../../../Shared/Amination/MobileLoading';

const MyBuyers = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [buyers, setBuyers] = useState([]);

    const url = `${process.env.REACT_APP_server_url}/getAllPhones?sellerId=${localStorage.getItem('secretCode')}`;
    useEffect(() => {
        fetch(url, {
            headers: { authorization: `bearer ${localStorage.getItem('token')}` }
        })
            .then(res => res.json())
            .then(data => setBuyers(Array.isArray(data) ? data : []))
            .catch(() => setBuyers([]))
            .finally(() => setIsLoading(false));
    }, [url])

    return (

        <div>
            {
                (isLoading) &&
                <div >
                    <MobileLoading />
                </div>

            }
            <div className={`surface overflow-x-auto w-full p-2 transition ${isLoading ? 'opacity-40' : ''}`}>
                <table className="data-table">
                    {/* <!-- head --> */}
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Buyer's Name</th>
                            <th>Buyer's Email</th>
                            <th>Purchased Product</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            (buyers.length > 0) &&
                            buyers.map((buyer, i) =>
                                <tr key={i}>
                                    <td>{i + 1}</td>


                                    <td>
                                        {buyer?.buyerName}
                                    </td>
                                    <td>
                                        {buyer?.buyerEmail}
                                    </td>
                                    <td>
                                        {buyer?.name}
                                    </td>


                                </tr>
                            )
                        }



                    </tbody>


                </table>
            </div>
        </div>
    );
};

export default MyBuyers;