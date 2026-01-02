import bcrypt from "bcryptjs";
import { Schema, model } from "mongoose";
import config from "../../config/envConfig";
import { FileSchema, userRole } from "../../shared/constant";
import { IUser } from "./user.interface";

/* ================= Schema ================= */
const userSchema = new Schema<IUser>(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    role: { type: String, enum: Object.values(userRole), default: "user" },
    password: { type: String, required: true, minlength: 6, select: false },
    status: { type: String, enum: ["active", "inactive", "deleted"], default: "active", select: false },
    avatar: FileSchema,
    lastLogin: { type: Date },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.avatar || !this.avatar.url) {
    const name = this.name || "User";
    this.avatar = {
      name,
      size: 0,
      status: "success",
      uid: Date.now().toString(),
      url: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
      mimetype: "image/webp",
    };
  }

  // password hash
  if (this.isModified("password") && this.password) {
    const saltRounds = Number(config.salt_round);

    if (isNaN(saltRounds)) {
      throw new Error("Invalid salt_round configuration");
    }

    const salt = await bcrypt.genSalt(saltRounds);
    this.password = await bcrypt.hash(this.password, salt);
  }
});

userSchema.methods.comparePassword = async function (password: string) {
  return bcrypt.compare(password, this.password);
};

const UserModel = model<IUser>("User", userSchema);
export default UserModel;
