
import React, { useEffect, useState } from 'react'
import './Orders.css'
import axios from 'axios'

const Orders = ({ url }) => {

    const [orders, setOrders] = useState([]);

    const fetchAllOrders = async () => {
        try {
            const response = await axios.get(url + "/api/order/list");

            if (response.data.success) {
                setOrders(response.data.data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchAllOrders();
    }, []);

    const updateStatus = async (status, orderId) => {
        try {
            const response = await axios.post(
                url + "/api/order/status",
                {
                    orderId,
                    status
                }
            );

            if (response.data.success) {
                await fetchAllOrders();
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className='orders'>
            <h3>All Orders ({orders.length})</h3>

            <div className="orders-list">

                {orders.map((order) => (
                    <div className="order-item" key={order._id}>

                        <div className="order-header">
                            <p>Order ID: {order._id}</p>
                            <p>
                                Date: {new Date(order.date).toLocaleDateString("en-IN")}
                            </p>
                        </div>

                        <hr />

                        <div className="order-food-items">
                            <h4>Food Items</h4>

                            {order.items.map((item, index) => (
                                <p key={index}>
                                    {item.name} × {item.quantity}
                                </p>
                            ))}
                        </div>


                        <div className="order-address">
                            <h4>Customer Details</h4>

                            <p>
                                <strong>Name:</strong> {order.address.firstName} {order.address.lastName}
                            </p>

                            <p>
                                <strong>Phone:</strong> {order.address.phone}
                            </p>

                            <p>
                                <strong>Email:</strong> {order.address.email}
                            </p>

                            <p>
                                <strong>Address:</strong> {order.address.street}, {order.address.city}, {order.address.state}, {order.address.zipcode}, {order.address.country}
                            </p>
                        </div>


                        <hr />

                        <div className="order-footer">
                            <p>Total Amount: <strong>₹{order.amount}</strong></p>

                            <p>
                                Payment: <strong>
                                    {order.payment ? "Paid" : "Pending"}
                                </strong>
                            </p>

                            <div>
                                <label>Order Status: </label>

                                <select
                                    value={order.status}
                                    onChange={(event) =>
                                        updateStatus(event.target.value, order._id)
                                    }
                                >
                                    <option value="Food Processing">Food Processing</option>
                                    <option value="Out for Delivery">Out for Delivery</option>
                                    <option value="Delivered">Delivered</option>
                                </select>
                            </div>
                        </div>

                    </div>
                ))}

            </div>
        </div>
    )
}

export default Orders
