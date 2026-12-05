import mongoose, { Document } from "mongoose";

export interface IVeterinarian extends Document {
  fullName: string;
  email: string;
  password: string;
  adharPic: string;
  degreeProof: string;
  createdAt: Date;
  updatedAt: Date;
}

const veterinarianSchema = new mongoose.Schema<IVeterinarian>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: 6 },
    adharPic: { type: String, default: "" },
    degreeProof: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model<IVeterinarian>("Veterinarian", veterinarianSchema);