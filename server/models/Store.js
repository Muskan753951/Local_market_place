import mongoose from "mongoose";

const storeSchema = new mongoose.Schema(
  {
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    storeName: {
  type: String,
  required: true,
  trim: true,
  unique: true,
},

    description: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    storeCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

   phone: {
  type: String,
  required: true,
  match: [/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"],
},
    image: {
      type: String,
      default: "",
    },

    isEnabled: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Store", storeSchema);