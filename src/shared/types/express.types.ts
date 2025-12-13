import { IUser } from "../../modules/users/user.model";

declare module "express-serve-static-core" {
    interface Request {
        id: string;
        userId?: string;
        user?: IUser;
    }
}