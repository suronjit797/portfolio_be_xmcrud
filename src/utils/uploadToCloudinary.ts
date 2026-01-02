import multer from "multer";

import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";

// Configure Multer Storage for Cloudinary
const imgStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "personal/portfolio_1/images",
    transformation: [{ width: 1024 }, { quality: "auto:eco" }, { fetch_format: "webp" }],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as Record<string, any>,
});

const fileStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "personal/portfolio_1/files",
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as Record<string, any>,
});

export const imageUploadCloudinary = multer({ storage: imgStorage });
export const fileUploadCloudinary = multer({ storage: fileStorage });
