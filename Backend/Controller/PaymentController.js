import Razorpay from "razorpay";
import crypto from "crypto";
import { Product } from "../model/ProuductSchema.js";
import Order from "../model/OrderSchema.js";
import dotenv from 'dotenv'
dotenv.config()

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 1. Create Razorpay Order
export const CreateRazorpayOrder = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        status: false,
        message: "Product ID is required",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        status: false,
        message: "Product not found",
      });
    }

    const amount = Math.round(Number(product.price) * 100);

    if (!Number.isSafeInteger(amount) || amount <= 0) {
      return res.status(400).json({
        status: false,
        message: "Invalid product price",
      });
    }

    // Correct Razorpay SDK method: orders.create()
    const razorpayOrder = await razorpay.orders.create({
      amount,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    return res.status(200).json({
      status: true,
      key: process.env.RAZORPAY_KEY_ID,
      razorpayOrder,
      product: {
        _id: Product._id,
        name: Product.name,
        price: Product.price,
      },
    });
  } catch (error) {
    console.error("Create Razorpay Order Error:", error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// 2. Verify Razorpay Payment and Save Order
export const VerifyRazorpayPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      productId,
      customer,
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !productId ||
      !customer
    ) {
      return res.status(400).json({
        status: false,
        message: "Payment or customer details are missing",
      });
    }

    // Verify Razorpay signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const signatureBuffer = Buffer.from(razorpay_signature, "hex");
    const expectedBuffer = Buffer.from(expectedSignature, "hex");

    if (
      signatureBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
    ) {
      return res.status(400).json({
        status: false,
        message: "Payment signature verification failed",
      });
    }

    // Find product from database
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        status: false,
        message: "Product not found",
      });
    }

    // Fetch Razorpay order from Razorpay servers
    const paymentOrder = await razorpay.orders.fetch(
      razorpay_order_id
    );

    const expectedAmount = Math.round(Number(product.price) * 100);

    if (
      paymentOrder.status !== "paid" ||
      paymentOrder.amount !== expectedAmount ||
      paymentOrder.currency !== "INR"
    ) {
      return res.status(400).json({
        status: false,
        message: "Payment is not confirmed or amount does not match",
      });
    }

    // Get logged-in user ID from authentication middleware
    const userId =
      req.user?.id ||
      req.user?._id ||
      req.userId;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "User ID not found. Check verifyToken middleware.",
      });
    }

    // Avoid duplicate order creation
    const existingOrder = await Order.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (existingOrder) {
      return res.status(200).json({
        status: true,
        message: "Order already exists",
        order: existingOrder,
      });
    }

    // Save verified order in MongoDB
    const order = await Order.create({
      userId,
      productId: String(product._id),
      productName: product.name,
      price: product.price,
      customer: {
        name: customer.name,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
        pincode: customer.pincode,
      },
      status: "Pending",
      paymentMethod: "Razorpay",
      paymentStatus: "Paid",
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
    });

    return res.status(201).json({
      status: true,
      message: "Payment verified and order created successfully",
      order,
    });
  } catch (error) {
    console.error("Verify Razorpay Payment Error:", error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
