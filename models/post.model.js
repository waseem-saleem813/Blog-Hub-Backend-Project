import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";


const postSchema = new mongoose.Schema(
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
      enum: ["Tech", "Life", "Education", "Other"],
      default: "Other",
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

postSchema.plugin(mongoosePaginate);
export const post = mongoose.model("post", postSchema);
