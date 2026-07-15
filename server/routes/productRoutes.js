import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  searchStoreProducts,
  filterByCategory,
} from "../controllers/productController.js";

const router = express.Router();

// ================= CUSTOMER =================

// Search Routes (Always First)
router.get("/search", searchProducts);

router.get("/store-search", searchStoreProducts);

router.get("/category/:categoryId", filterByCategory);

// Product List
router.get("/", getAllProducts);

// Single Product (Always Last)
router.get("/:id", getSingleProduct);

// ================= VENDOR =================

router.post(
  "/create",
  protect,
  authorize("vendor"),
  upload.single("image"),
  createProduct
);

router.put(
  "/update/:id",
  protect,
  authorize("vendor"),
  upload.single("image"),
  updateProduct
);

router.delete(
  "/delete/:id",
  protect,
  authorize("vendor"),
  deleteProduct
);

export default router;