import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      require: true,
      maxlength: 120,
    },
    content: {
      type: String,
      require: true,
      minlength: 20,
    },
    category: {
      type: String,
      enum: [Tech, Life, Education, Other],
      default: Other,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const user = mongoose.model("user", userSchema);
