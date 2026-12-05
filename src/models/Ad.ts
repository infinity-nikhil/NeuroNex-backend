import mongoose, { Document } from "mongoose";

export interface IAd extends Document {
  type: "SPONSOR" | "ANNOUNCEMENT";
  title: string;
  description?: string;
  image: string;
  linkUrl?: string;
  city: "ALL" | "BHUBANESWAR" | "CUTTACK";
  startDate: Date;
  endDate?: Date;
  isActive: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const adSchema = new mongoose.Schema<IAd>(
  {
    type: { type: String, enum: ["SPONSOR", "ANNOUNCEMENT"], required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    image: { type: String, default: "" }, // Cloudinary URL
    linkUrl: { type: String, trim: true }, // sponsor website, event page...

    // which city should see it
    city: {
      type: String,
      enum: ["ALL", "BHUBANESWAR", "CUTTACK"],
      default: "ALL",
    },

    // when it should be shown
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date }, // empty = shown until the admin removes it

    // lets the admin hide it without deleting
    isActive: { type: Boolean, default: true },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

adSchema.index({ isActive: 1, type: 1, endDate: 1 });

export default mongoose.model<IAd>("Ad", adSchema);