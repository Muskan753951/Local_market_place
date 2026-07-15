import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

import {

createCategory,

getAllCategories,

updateCategory,

deleteCategory,

} from "../controllers/categoryController.js";

const router = express.Router();

// Public

router.get("/", getAllCategories);

// Admin

router.post(

"/create",

protect,

authorize("admin"),

createCategory

);

router.put(

"/update/:id",

protect,

authorize("admin"),

updateCategory

);

router.delete(

"/delete/:id",

protect,

authorize("admin"),

deleteCategory

);

export default router;