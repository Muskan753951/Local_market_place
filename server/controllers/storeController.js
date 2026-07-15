import Store from "../models/Store.js";

// ================= CREATE STORE =================

export const createStore = async (req, res) => {
  try {
    // Check if vendor already has a store
    const existingStore = await Store.findOne({
      vendor: req.user._id,
    });

    if (existingStore) {
      return res.status(400).json({
        success: false,
        message: "Store already exists",
      });
    }

    const store = await Store.create({
      vendor: req.user._id,
      storeName: req.body.storeName,
      description: req.body.description,
      address: req.body.address,
      storeCategory: req.body.storeCategory,
      city: req.body.city,
      state: req.body.state,
      pincode: req.body.pincode,
      phone: req.body.phone,
      image: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      success: true,
      message: "Store Created Successfully",
      store,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= GET MY STORE =================

export const getMyStore = async (req, res) => {
  try {

    const store = await Store.findOne({
      vendor: req.user._id,
    }).populate("storeCategory", "categoryName");

    res.status(200).json({
      success: true,
      store,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= UPDATE STORE =================

export const updateStore = async (req, res) => {
  try {

    const store = await Store.findOne({
      vendor: req.user._id,
    });

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found",
      });
    }

    store.storeName = req.body.storeName || store.storeName;
    store.description = req.body.description || store.description;
    store.address = req.body.address || store.address;
    store.storeCategory =
      req.body.storeCategory || store.storeCategory;
    store.city = req.body.city || store.city;
    store.state = req.body.state || store.state;
    store.pincode = req.body.pincode || store.pincode;
    store.phone = req.body.phone || store.phone;

    if (req.file) {
      store.image = req.file.filename;
    }

    await store.save();

    res.status(200).json({
      success: true,
      message: "Store Updated Successfully",
      store,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= DELETE STORE =================

export const deleteStore = async (req, res) => {
  try {

    const store = await Store.findOne({
      vendor: req.user._id,
    });

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found",
      });
    }

    await Store.findByIdAndDelete(store._id);

    res.status(200).json({
      success: true,
      message: "Store Deleted Successfully",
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

    const stores = await Store.find({
      isEnabled: true,
    })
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