import mongoose, { Document } from "mongoose";

export interface IPendingVeterinarian extends Document {
  fullName: string;
  email: string;
  password: string;
  adharPic: string;
  degreeProof: string;
  createdAt: Date;
  updatedAt: Date;
}

const pendingVeterinarianSchema = new mongoose.Schema<IPendingVeterinarian>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    adharPic: {
      type: String,
      default: "",
    },
    degreeProof: {
      type: String, // degree certificate / registration proof
      default: "",
    },
  },
  { timestamps: true } // createdAt & updatedAt
);

const PendingVeterinarian = mongoose.model<IPendingVeterinarian>(
  "PendingVeterinarian",
  pendingVeterinarianSchema
);

export default PendingVeterinarian;