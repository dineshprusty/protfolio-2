import mongoose from "mongoose";

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 100, trim: true },
    email: { type: String, required: true, maxlength: 254, trim: true },
    subject: { type: String, required: true, maxlength: 160, trim: true },
    message: { type: String, required: true, maxlength: 5000, trim: true },
  },
  { timestamps: true },
);

export default mongoose.models.ContactMessage ||
  mongoose.model("ContactMessage", contactMessageSchema);
