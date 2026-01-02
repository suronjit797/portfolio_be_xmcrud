import { Document } from "mongoose";
import { FileInterface } from "../../global/globalInterfaces";

export interface IUser extends Document {
  name: string;
  email: string;
  role: "superAdmin" | "admin" | "user";
  password: string;
  status: "active" | "inactive" | "deleted";
  avatar: FileInterface;
  lastLogin: Date;
}
