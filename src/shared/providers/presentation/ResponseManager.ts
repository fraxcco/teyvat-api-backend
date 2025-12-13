import { Response } from "express";
import { PaginationMeta } from "../../types/pagination.types";

export class ResponseManager {
    public static send<T>(res: Response, data: T, statusCode: number = 200, meta?: PaginationMeta) {
        return res.status(statusCode).json({
            success: true,
            status: statusCode,
            data,
            meta,
        });
    }

    public static error(res: Response, message: string, statusCode: number = 500) {
        return res.status(statusCode).json({
            success: false,
            status: statusCode,
            message,
        });
    }
}
