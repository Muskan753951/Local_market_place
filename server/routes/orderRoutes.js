import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

import {
  placeOrder,
  getMyOrders,
  getVendorOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

const router = express.Router();

// ================= CUSTOMER =================

router.post(
  "/place",
  protect,
  authorize("customer"),
  placeOrder
);

router.get(
  "/my-orders",
  protect,
  authorize("customer"),
  getMyOrders
);

// ================= VENDOR =================

router.get(
  "/vendor-orders",
  protect,
  authorize("vendor"),
  getVendorOrders
);

router.put(
  "/status/:id",
  protect,
  authorize("vendor"),
  updateOrderStatus
);

export default router;