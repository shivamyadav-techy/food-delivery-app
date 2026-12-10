
import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../components/context/StoreContext'
import axios from 'axios'

const MyOrders = () => {

    const { url, token } = useContext(StoreContext);
    const [orders, setOrders] = useState([]);

    const fetchOrders = async () => {
        const response = await axios.post(
            url + "/api/order/userorders",
            {},
            { headers: { token } }
        );

        if (response.data.success) {
            setOrders(response.data.data);
        }
    };

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token]);

    return (
        <div className='my-orders'>
            <h2>My Orders</h2>


            <div className="container">
                <div className="my-orders-order order-header">
                    <p>Food Items</p>
                    <p>Amount</p>
                    <p>Order Date</p>
                    <p>Items</p>
                    <p>Order Status</p>
                    <p>Payment Status</p>
                </div>
                {orders.length === 0 ? (
                    <p>You haven't placed any orders yet.</p>
                ) : (
                    orders.map((order) => (
                        <div key={order._id} className="my-orders-order">

                            <div className="order-items">
                                {order.items.map((item, index) => (
                                    <div className="order-item" key={index}>
                                        <img
                                            src={url + "/images/" + item.image}
                                            alt={item.name}
                                        />
                                        <span>{item.name} x {item.quantity}</span>
                                    </div>
                                ))}
                            </div>

                            <p>₹{order.amount}</p>

                            <p>
                                Date: {new Date(order.date).toLocaleDateString("en-IN")}
                            </p>

                            <p>Items: {order.items.length}</p>

                            <p className="order-status">
                                <span>●</span> {order.status}
                            </p>

                            <p>{order.payment ? "Paid" : "Payment Pending"}</p>

                        </div>
                    ))
                )}
            </div>

        </div>
    )
}

export default MyOrders;
