import Product from "../models/Product.js";
import Store from "../models/Store.js";

// ================= CREATE PRODUCT =================

export const createProduct = async (req, res) => {
  try {
    const store = await Store.findOne({
      vendor: req.user._id,
      isEnabled: true,
    });

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Please create or enable your store first.",
      });
    }

    const product = await Product.create({
      vendor: req.user._id,
      store: store._id,
      productName: req.body.productName,
      description: req.body.description,
      category: req.body.category,
      price: req.body.price,
      stock: req.body.stock,
      returnEligible: req.body.returnEligible || false,
      image: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      success: true,
      message: "Product Created Successfully",
      product,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= GET ALL PRODUCTS =================

export const getAllProducts = async (req, res) => {
  try {

    const products = await Product.find({
      isAvailable: true,
    })
      .populate("vendor", "name email")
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

// ================= GET SINGLE PRODUCT =================

export const getSingleProduct = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id)
      .populate("vendor", "name email")
      .populate("store", "storeName")
      .populate("category", "categoryName");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= UPDATE PRODUCT =================

export const updateProduct = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    if (product.vendor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    product.productName = req.body.productName || product.productName;
    product.description = req.body.description || product.description;
    product.category = req.body.category || product.category;
    product.price = req.body.price || product.price;
    product.stock = req.body.stock || product.stock;

    product.returnEligible =
      req.body.returnEligible ?? product.returnEligible;

    if (req.file) {
      product.image = req.file.filename;
    }

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product Updated Successfully",
      product,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// ================= DELETE PRODUCT =================

export const deleteProduct = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not Found",
      });
    }

    if (product.vendor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    await Product.findByIdAndDelete(product._id);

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

// ================= SEARCH PRODUCT =================

export const searchProducts = async (req, res) => {
  try {

    const keyword = req.query.keyword || "";

    const products = await Product.find({
      productName: {
        $regex: keyword,
        $options: "i",
      },
      isAvailable: true,
    })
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

// ================= SEARCH STORE PRODUCTS =================

export const searchStoreProducts = async (req, res) => {
  try {

    const keyword = req.query.keyword || "";

    const products = await Product.find({
      isAvailable: true,
    })
      .populate({
        path: "store",
        match: {
          storeName: {
            $regex: keyword,
            $options: "i",
          },
        },
      })
      .populate("category", "categoryName");

    const filteredProducts = products.filter(
      (product) => product.store !== null
    );

    res.status(200).json({
      success: true,
      count: filteredProducts.length,
      products: filteredProducts,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= FILTER BY CATEGORY =================

export const filterByCategory = async (req, res) => {
  try {

    const products = await Product.find({
      category: req.params.categoryId,
      isAvailable: true,
    })
      .populate("category", "categoryName")
      .populate("store", "storeName");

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