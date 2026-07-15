import Category from "../models/Category.js";

// ================= CREATE CATEGORY =================

export const createCategory = async (req, res) => {
  try {

    const { categoryName, description } = req.body;

    const existing = await Category.findOne({ categoryName });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      });
    }

    const category = await Category.create({
      categoryName,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Category Created Successfully",
      category,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= GET ALL CATEGORIES =================

export const getAllCategories = async (req, res) => {

  try {

    const categories = await Category.find({
      isActive: true,
    });

    res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// ================= UPDATE CATEGORY =================

export const updateCategory = async (req, res) => {

  try {

    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category Not Found",
      });
    }

    category.categoryName =
      req.body.categoryName || category.categoryName;

    category.description =
      req.body.description || category.description;

    await category.save();

    res.status(200).json({
      success: true,
      message: "Category Updated Successfully",
      category,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// ================= DELETE CATEGORY =================

export const deleteCategory = async (req, res) => {

  try {

    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category Not Found",
      });
    }

    await Category.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Category Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};