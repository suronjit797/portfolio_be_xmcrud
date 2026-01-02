// import { JwtPayload } from "jsonwebtoken";
// import { CustomJwtPayload } from "../global/globalInterfaces";
import { TUser } from "../app/user/user.interface";

declare global {
  namespace Express {
    interface Request {
      user: TUser;
      partialFilter: array;
    }
  }
}
