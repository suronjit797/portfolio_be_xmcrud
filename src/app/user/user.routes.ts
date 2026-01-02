import { generateCrudRoutes, partialFilterMiddlewares } from "xmcrud";
import UserModel from "./user.model";
import { Router } from "express";
import { zodMiddleware } from "../../middleware/zodValidator";
import { userCreateZodSchema, userUpdateZodSchema } from "./user.validation";

const partialFilterItems = [""]; // only key from model (type: string)

const userRouter = Router();

const curdRouter = generateCrudRoutes({
  mongooseModel: UserModel,
  name: "user", //! name same as route name
  // ioredis: redis,  // optional if has redis in app
  middlewares: {
    getAll: [partialFilterMiddlewares(partialFilterItems)],
    create: [zodMiddleware(userCreateZodSchema)],
    update: [zodMiddleware(userUpdateZodSchema)],
    // getSingle: [],
    // remove: [],
    // updateMany: [],
    // removeMany: [],
  },
});

// Other custom routes

// userRouter.get('/test', async (req, res) => {
//   const data = await UserModel.find()
//   res.send(data)
// })

// must be end of router
userRouter.use(curdRouter);

export default userRouter;
