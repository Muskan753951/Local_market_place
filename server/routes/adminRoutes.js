import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

import {
  getDashboard,
  getAllVendors,
  approveVendor,
  rejectVendor,
  getAllStores,
enableStore,
disableStore,
getAllProductsAdmin,
deleteProductAdmin,
getAllOrders,
} from "../controllers/adminController.js";

const router = express.Router();

// ================= DASHBOARD =================

router.get(
  "/dashboard",
  protect,
  authorize("admin"),
  getDashboard
);

// ================= VENDORS =================

router.get(
  "/vendors",
  protect,
  authorize("admin"),
  getAllVendors
);

// ================= APPROVE VENDOR =================

router.put(
  "/approve/:id",
  protect,
  authorize("admin"),
  approveVendor
);

// ================= REJECT VENDOR =================

router.put(
  "/reject/:id",
  protect,
  authorize("admin"),
  rejectVendor
);
// ================= STORE MANAGEMENT =================

router.get(
  "/stores",
  protect,
  authorize("admin"),
  getAllStores
);

router.put(
  "/store-enable/:id",
  protect,
  authorize("admin"),
  enableStore
);

router.put(
  "/store-disable/:id",
  protect,
  authorize("admin"),
  disableStore
);

// ================= PRODUCT MANAGEMENT =================

router.get(
  "/products",
  protect,
  authorize("admin"),
  getAllProductsAdmin
);

router.delete(
  "/product/:id",
  protect,
  authorize("admin"),
  deleteProductAdmin
);

// ================= ORDER MANAGEMENT =================

router.get(
  "/orders",
  protect,
  authorize("admin"),
  getAllOrders
);

export default router;