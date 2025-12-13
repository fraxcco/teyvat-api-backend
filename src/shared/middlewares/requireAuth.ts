import { container } from "tsyringe";
import { Request, Response, NextFunction } from "express";
import { ERROR_MESSAGES } from "../constants/errors";
import { AppError } from "../providers/presentation/AppError";
import { AuthService } from ".././../modules/auth/auth.service";
import config from "../../config";
import jwt from "jsonwebtoken";

const API_KEY_REGEX = /^[0-9a-fA-F]{64}$/;

export const requireUserAuth = async (req: Request, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
        const token = authHeader.split(" ")[1];

        if (token) {
            try {
                const decoded = jwt.verify(token, config.jwtSecret) as jwt.JwtPayload;
                req.userId = decoded.id;
                return next();
            } catch (error) {
                if (error instanceof jwt.TokenExpiredError) {
                    throw new AppError(ERROR_MESSAGES.AUTH_TOKEN_EXPIRED, 401);
                }

                throw new AppError(ERROR_MESSAGES.AUTH_INVALID_TOKEN, 401);
            }
        }
    }

    throw new AppError(ERROR_MESSAGES.AUTH_REQUIRED, 401);
};

export const requireApiKey = async (req: Request, _res: Response, next: NextFunction) => {
    if(config.node_env === "test") return next();

    const apiKeyHeader = req.headers["x-api-key"] as string | undefined;

    if (apiKeyHeader) {
        if (!API_KEY_REGEX.test(apiKeyHeader)) {
            throw new AppError(ERROR_MESSAGES.API_KEY_REGEX, 401);
        }

        const authService = container.resolve(AuthService);
        const userId = await authService.findUserByApiKey(apiKeyHeader);

        if (userId) {
            req.userId = userId;
            return next();
        }
    }

    throw new AppError(ERROR_MESSAGES.API_KEY_REQUIRED, 401);
};