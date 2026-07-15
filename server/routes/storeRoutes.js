import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  createStore,
  getMyStore,
  updateStore,
  deleteStore,
  getAllStores,
} from "../controllers/storeController.js";

const router = express.Router();

router.post(
  "/create",
  protect,
  authorize("vendor"),
  upload.single("image"),
  createStore
);

router.get(
  "/my-store",
  protect,
  authorize("vendor"),
  getMyStore
);

router.put(
  "/update",
  protect,
  authorize("vendor"),
  upload.single("image"),
  updateStore
);

router.delete(
  "/delete",
  protect,
  authorize("vendor"),
  deleteStore
);

router.get("/all", getAllStores);

export default router;