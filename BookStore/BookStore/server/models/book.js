import mongoose from "mongoose";

const bookSchema = mongoose.Schema(
  {
    bookName: { type: String, required: true, unique: true },
    bookPrice: { type: Number, required: true },
    bookAuthor: { type: String, required: true },
    bookPublishDate: { type: String, required: true },
  },
  {
    timeStamps: true,
  }
);

export default mongoose.model("Book", bookSchema);
