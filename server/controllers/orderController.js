import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import OrderItem from "../models/OrderItem.js";

// ================= PLACE ORDER =================

export const placeOrder = async (req, res) => {
  try {

    const { deliveryAddress } = req.body;

    const cart = await Cart.findOne({
      customer: req.user._id,
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is Empty",
      });
    }

    let totalAmount = 0;

    const orderItems = [];

    for (const item of cart.items) {

      const orderItem = await OrderItem.create({

        product: item.product._id,

        quantity: item.quantity,

        price: item.price,

      });

      totalAmount += item.price * item.quantity;

      orderItems.push(orderItem._id);

    }

    const order = await Order.create({

      customer: req.user._id,

      items: orderItems,

      deliveryAddress,

      totalAmount,

      paymentMethod: "COD",

    });

    cart.items = [];

    await cart.save();

    res.status(201).json({

      success: true,

      message: "Order Placed Successfully",

      order,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }
};

// ================= CUSTOMER ORDER HISTORY =================

export const getMyOrders = async (req, res) => {

  try {

    const orders = await Order.find({

      customer: req.user._id,

    }).populate({

      path: "items",

      populate: {

        path: "product",

      },

    });

    res.status(200).json({

      success: true,

      count: orders.length,

      orders,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }

};
// ================= VENDOR ORDERS =================

export const getVendorOrders = async (req, res) => {
  try {

    const orders = await Order.find()
      .populate({
        path: "items",
        populate: {
          path: "product",
        },
      })
      .populate("customer", "name email phone");

    const vendorOrders = orders.filter((order) =>
      order.items.some(
        (item) =>
          item.product &&
          item.product.vendor.toString() === req.user._id.toString()
      )
    );

    res.status(200).json({
      success: true,
      count: vendorOrders.length,
      orders: vendorOrders,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= UPDATE ORDER STATUS =================

export const updateOrderStatus = async (req, res) => {
  try {

    const { orderStatus } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order Not Found",
      });
    }

    order.orderStatus = orderStatus;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order Status Updated",
      order,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};