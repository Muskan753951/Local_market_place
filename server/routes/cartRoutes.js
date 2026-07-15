import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

import {
  addToCart,
  getCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";

const router = express.Router();

// Customer Cart APIs

router.post(
  "/add",
  protect,
  authorize("customer"),
  addToCart
);

router.get(
  "/",
  protect,
  authorize("customer"),
  getCart
);

router.put(
  "/update/:productId",
  protect,
  authorize("customer"),
  updateCartQuantity
);

router.delete(
  "/remove/:productId",
  protect,
  authorize("customer"),
  removeFromCart
);

router.delete(
  "/clear",
  protect,
  authorize("customer"),
  clearCart
);

export default router;