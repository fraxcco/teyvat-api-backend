import { Request, Response, NextFunction } from "express";
import { asyncLocalStorage } from "../providers/logger";
import { randomUUID } from "crypto";

export const requestId = (req: Request, res: Response, next: NextFunction) => {
    req.id = (req.headers["x-request-id"] as string) || randomUUID();
    res.setHeader("X-Request-ID", req.id);

    asyncLocalStorage.run({ requestId: req.id }, () => {
        next();
    });
};
