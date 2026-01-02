import { RequestHandler } from "express";

export const partialFilterMiddlewares =
  (keys: string[]): RequestHandler =>
  (req, res, next) => {
    req.partialFilter = keys;
    next();
  };

export const setUserToBody: RequestHandler = (req, res, next) => {
  try {
    req.body.user = req.user._id;
    next();
  } catch (error) {
    next(error);
  }
};
