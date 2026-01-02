import path from "path";
import express from "express";
import { fileUploadCloudinary, imageUploadCloudinary } from "../utils/uploadToCloudinary";

import { auth } from "../middleware/auth";
import userRouter from "./user/user.routes";

const router = express.Router();

const moduleRoute = [

  { path: "/users", routes: userRouter, auth: false },

];

moduleRoute.forEach((route) =>
  route.auth ? router.use(route.path, auth(), route.routes) : router.use(route.path, route.routes),
);

// image upload
router.post("/image-upload", imageUploadCloudinary.single("photo"), (req, res, next) => {
  try {
    const data = {
      uid: req.file?.filename,
      name: req.file?.filename.split("/").pop() + ".webp",
      url: req.file?.path,
      size: req.file?.size,
      mimetype: req.file?.mimetype,
    };

    res.send({
      success: true,
      message: "File uploaded successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
});

router.post("/file-upload", fileUploadCloudinary.single("file"), (req, res, next) => {
  try {
    const originalName = req.file?.originalname || "";
    const extension = path.extname(originalName);

    const data = {
      uid: req.file?.filename,
      name: req.file?.filename.split("/").pop() + extension,
      url: req.file?.path,
      size: req.file?.size,
      mimetype: req.file?.mimetype,
    };
    console.log(req.file, data);

    res.send({
      success: true,
      message: "File uploaded successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
