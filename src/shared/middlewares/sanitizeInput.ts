import { Request, Response, NextFunction } from "express";
import mongoSanitize from "express-mongo-sanitize";

export const sanitizeInput = (req: Request, _res: Response, next: NextFunction) => {
    mongoSanitize.sanitize(req.body);
    mongoSanitize.sanitize(req.query);
    mongoSanitize.sanitize(req.params);

    next();
};
