import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { AppError } from "../providers/presentation/AppError";
import { ERROR_MESSAGES } from "../constants/errors";

type ValidationTarget = "body" | "query" | "params";

export const validate = (schema: ZodSchema, target: ValidationTarget = "body") => {
    return (req: Request, _res: Response, next: NextFunction) => {
        try {
            const data = req[target];
            const result = schema.parse(data);

            Object.defineProperty(req, target, {
                value: result,
                writable: true,
                enumerable: true,
                configurable: true,
            });

            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const errorMessage = error.issues.map((e) => `${e.path.join(".")}: ${e.message}`).join(", ");
                next(new AppError(errorMessage, 400));
            } else {
                next(new AppError(ERROR_MESSAGES.VALIDATION_ERROR, 400));
            }
        }
    };
};

export const validateRequest = (schema: ZodSchema) => validate(schema, "body");
export const validateQuery = (schema: ZodSchema) => validate(schema, "query");
export const validateParams = (schema: ZodSchema) => validate(schema, "params");
