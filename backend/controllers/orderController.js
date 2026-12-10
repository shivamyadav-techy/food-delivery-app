import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Razorpay from "razorpay";
import crypto from "crypto";

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// placing user order for frontend

const placeorder = async (req, res) => {
    try {
        const options = {
            amount: Math.round(Number(req.body.amount) * 100),
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        };

        // Create order on Razorpay
        const razorpayOrder = await razorpay.orders.create(options);

        // Save pending order in MongoDB
        const newOrder = new orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address,
            razorpayOrderId: razorpayOrder.id,
            payment: false
        });

        await newOrder.save();

        res.json({
            success: true,
            order: razorpayOrder,
            key_id: process.env.RAZORPAY_KEY_ID
        });

    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};

const verifyOrder = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        const generated_signature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (generated_signature !== razorpay_signature) {
            return res.json({
                success: false,
                message: "Payment verification failed"
            });
        }

        const order = await orderModel.findOne({
            razorpayOrderId: razorpay_order_id,
            userId: req.body.userId
        });

        if (!order) {
            return res.json({
                success: false,
                message: "Order not found"
            });
        }

        order.payment = true;
        order.paymentId = razorpay_payment_id;

        await order.save();

        await userModel.findByIdAndUpdate(req.body.userId, {
            cartData: {}
        });

        res.json({
            success: true,
            message: "Payment verified successfully"
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message
        });
    }
};

const userOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({
            userId: req.body.userId
        });

        res.json({
            success: true,
            data: orders
        });

    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};

const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({});

        res.json({
            success: true,
            data: orders
        });

    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: error.message
        });
    }
};


const updateStatus = async (req, res) => {
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId, {
            status: req.body.status
        });

        res.json({
            success: true,
            message: "Status Updated"
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message
        });
    }
};

export { placeorder, verifyOrder, userOrders, listOrders, updateStatus };