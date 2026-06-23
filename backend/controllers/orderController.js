import { Order } from "../models/orderModel.js";
import crypto from "crypto";
import { Cart } from "../models/cartModel.js";
import razorpayInstance from "../config/razorpay.js";
import { User } from "../models/userModel.js";
import { Product } from "../models/productModel.js";
// ======================================
// CREATE ORDER
// ======================================
export const createOrder = async (req, res) => {
  try {
    const { products, amount, tax, shipping, currency } = req.body;

    const options = {
      amount: Math.round(amount * 100),

      currency: currency || "INR",

      receipt: `receipt_${Date.now()}`,
    };

    // CREATE RAZORPAY ORDER

    const razorpayOrder = await razorpayInstance.orders.create(options);

    // SAVE ORDER IN MONGODB

    const newOrder = await Order.create({
      user: req.user._id,

      products,

      amount,

      tax,

      shipping,

      currency: currency || "INR",

      status: "pending",

      razorpayOrderId: razorpayOrder.id,
    });

    return res.status(200).json({
      success: true,

      order: razorpayOrder,

      dbOrder: newOrder,
    });
  } catch (error) {
    console.log("CREATE ORDER ERROR:", error);

    return res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};
// ======================================
// VERIFY PAYMENT
// ======================================
export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      paymentFailed,
    } = req.body;

    const userId = req.user._id;

    // ======================================
    // PAYMENT FAILED
    // ======================================

    if (paymentFailed) {
      const order = await Order.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        { status: "Failed" },
        { new: true },
      );

      return res.status(400).json({
        success: false,
        message: "Payment Failed",
        order,
      });
    }

    // ======================================
    // VERIFY SIGNATURE
    // ======================================

    const sign = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    // ======================================
    // PAYMENT SUCCESS
    // ======================================

    if (expectedSignature === razorpay_signature) {
      // Update order
      const order = await Order.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        {
          status: "Paid",
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
        },
        { new: true },
      );

      // Clear cart
      await Cart.findOneAndUpdate(
        { user: userId },
        {
          $set: {
            items: [],
            totalPrice: 0,
          },
        },
      );

      return res.status(200).json({
        success: true,
        message: "Payment Verified Successfully",
        order,
      });
    } else {
      // Invalid signature
      await Order.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        { status: "Failed" },
        { new: true },
      );

      return res.status(400).json({
        success: false,
        message: "Invalid Signature",
      });
    }
  } catch (error) {
    console.log("VERIFY PAYMENT ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMyOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await Order.find({ user: userId })
      .populate({
        path: "products.productId",
        select: "productName productPrice productImg",
      })
      .populate("user", "firstName lastName email");
    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.log("Error fetching orders:", error);
    res.status(500).json({ message: error.message });
  }
};

// Admin Only 
export const getUserOrders = async (req, res) =>{

try{

  const {userId} = req.params;
  const orders = await Order.find({user:userId}).populate({
    path: "products.productId",
    select: "productName productPrice productImg",
  }) //fetch product details 
  .populate("user", "firstName lastName email"); //fetch user details
  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  })
} catch (error) {
  console.log("Error fetching user order:", error);
  res.status(500).json({ message: error.message });
}
}

export const getAllOrdersAdmin = async (req, res) =>{
  try {
    const orders = await Order.find()
    .sort({createdAt: -1}) // show latest order first 
    .populate(
      "user", "firstName lastName email" // populate user info 
    )
    .populate("products.productId", "productName productPrice productImg"); // populate product details
    
    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.log("Failed all admin orders:", error);
    res.status(500).json({ message: error.message });
  }
}


export const getSalesData = async(req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalProducts = await Product.countDocuments({});
    const totalOrders = await Order.countDocuments({ status: "Paid" });

    // Total sales amount 
    const totalSaleAgg = await Order.aggregate([
      { $match: { status: "Paid" } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const totalSales = totalSaleAgg[0]?.total || 0;

    // Sales grouped by date (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const salesByData = await Order.aggregate([
      {
        $match: { status: "Paid", createdAt: { $gte: thirtyDaysAgo } }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          amount: {
            $sum: "$amount"
          }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    const formattedSales = salesByData.map((item) => ({
      date: item._id,
      amount: item.amount
    }));

    console.log(formattedSales);

    res.json({
      success: true,
      totalUsers,
      totalProducts,
      totalOrders,
      totalSales,
      sales: formattedSales
    });
  } catch (error) {
    console.error("Error fetching sales data:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
