
import Order from "../model/OrderSchema.js";

export const CreateOrder = async (req, res) => {
  try {
    const { productId, productName, price, customer } = req.body;

    if (
      !productId ||
      !productName ||
      price === undefined ||
      !customer?.name ||
      !customer?.phone ||
      !customer?.address ||
      !customer?.city ||
      !customer?.pincode
    ) {
      return res.status(400).json({
        status: false,
        message: "Please fill all fields",
      });
    }

    if (!/^\d{10}$/.test(String(customer.phone))) {
      return res.status(400).json({
        status: false,
        message: "Phone number must be 10 digits",
      });
    }

    if (!/^\d{6}$/.test(String(customer.pincode))) {
      return res.status(400).json({
        status: false,
        message: "Pincode must be 6 digits",
      });
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        status: false,
        message: "Invalid product price",
      });
    }

    const order = await Order.create({
      userId: req.user.id,
      productId: String(productId),
      productName: productName.trim(),
      price: numericPrice,
      customer,
    });

    return res.status(201).json({
      status: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// Logged-in user ke saare orders
export const GetOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
// Admin: saare customers ke orders
export const GetAllOrdersAdmin = async (req, res) => {
  try {
    const orders = await Order.find({})
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


// Ek order ki details
export const GetOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        status: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      status: true,
      order,
    });

    
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Invalid order ID or server error",
    });
  }
};


export const UpdateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        status: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        status: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

export const GetOrderDetailsAdmin = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        status: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      status: true,
      order,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

