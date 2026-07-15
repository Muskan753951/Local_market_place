import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    store: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },

   productName: {
  type: String,
  required: true,
  trim: true,
  maxlength: 100,
},

    description: {
  type: String,
  required: true,
  maxlength: 500,
},

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    price: {
  type: Number,
  required: true,
  min: 1,
  max: 1000000,
},

    stock: {
  type: Number,
  required: true,
  default: 0,
  min: 0,
  max: 10000,
},

    image: {
      type: String,
      default: "",
    },

    returnEligible: {
      type: Boolean,
      default: false,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;