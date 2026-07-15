import User from "../models/User.js";
import Store from "../models/Store.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

// ================= ADMIN DASHBOARD =================

export const getDashboard = async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({
      role: "customer",
    });

    const totalVendors = await User.countDocuments({
      role: "vendor",
    });

    const totalStores = await Store.countDocuments();

    const totalProducts = await Product.countDocuments();

    const totalOrders = await Order.countDocuments();

    res.status(200).json({
      success: true,
      dashboard: {
        totalCustomers,
        totalVendors,
        totalStores,
        totalProducts,
        totalOrders,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= GET ALL VENDORS =================

export const getAllVendors = async (req, res) => {
  try {

    const vendors = await User.find({
      role: "vendor",
    }).select("-password");

    res.status(200).json({
      success: true,
      count: vendors.length,
      vendors,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= APPROVE VENDOR =================

export const approveVendor = async (req, res) => {
  try {

    const vendor = await User.findById(req.params.id);

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor Not Found",
      });
    }

    vendor.isApproved = true;

    await vendor.save();

    res.status(200).json({
      success: true,
      message: "Vendor Approved Successfully",
      vendor,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= REJECT VENDOR =================

export const rejectVendor = async (req, res) => {
  try {

    const vendor = await User.findById(req.params.id);

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor Not Found",
      });
    }

    vendor.isApproved = false;

    await vendor.save();

    res.status(200).json({
      success: true,
      message: "Vendor Rejected Successfully",
      vendor,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// ================= GET ALL STORES =================

export const getAllStores = async (req, res) => {
  try {
    const stores = await Store.find()
      .populate("vendor", "name email phone")
      .populate("storeCategory", "categoryName");

    res.status(200).json({
      success: true,
      count: stores.length,
      stores,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= ENABLE STORE =================

export const enableStore = async (req, res) => {
  try {

    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store Not Found",
      });
    }

    store.isEnabled = true;

    await store.save();

    res.status(200).json({
      success: true,
      message: "Store Enabled Successfully",
      store,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DISABLE STORE =================

export const disableStore = async (req, res) => {
  try {

    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store Not Found",
      });
    }

    store.isEnabled = false;

    await store.save();

    res.status(200).json({
      success: true,
      message: "Store Disabled Successfully",
      store,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL PRODUCTS =================

export const getAllProductsAdmin = async (req, res) => {
  try {

    const products = await Product.find()
      .populate("vendor", "name")
      .populate("store", "storeName")
      .populate("category", "categoryName");

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE PRODUCT =================

export const deleteProductAdmin = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Product Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL ORDERS =================

export const getAllOrders = async (req, res) => {
  try {

    const orders = await Order.find()
      .populate("customer", "name email")
      .populate({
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