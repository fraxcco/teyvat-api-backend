let errorMock: jest.Mock;

jest.mock("../../../src/shared/providers/logger", () => ({
    __esModule: true,
    default: {
        error: (...args: any[]) => errorMock(...args),
    },
}));

import { errorHandler } from "../../../src/shared/middlewares/errorHandler";
import { ResponseManager } from "../../../src/shared/providers/presentation/ResponseManager";
import { ERROR_MESSAGES } from "../../../src/shared/constants/errors";
import { AppError } from "../../../src/shared/providers/presentation/AppError";

jest.mock("../../../src/shared/providers/presentation/ResponseManager");

const makeMockRes = () => ({
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
});

describe("errorHandler middleware", () => {
    let req: any, res: any, next: any;

    beforeEach(() => {
        errorMock = jest.fn();
        req = { id: "reqid", url: "/url", method: "GET", body: {}, ip: "123.123.123.123" };
        res = makeMockRes();
        next = jest.fn();
        jest.clearAllMocks();
    });

    it("handles AppError", () => {
        const err = new AppError("fail", 400);
        (ResponseManager.error as any).mockReturnValue("response");
        errorHandler(err, req, res, next);
        expect(ResponseManager.error).toHaveBeenCalledWith(res, "fail", 400);
        expect(errorMock).toHaveBeenCalled();
    });

    it("handles CastError", () => {
        const err = { name: "CastError", message: "cast fail" } as any;
        (ResponseManager.error as any).mockReturnValue("response");
        errorHandler(err, req, res, next);
        expect(ResponseManager.error).toHaveBeenCalledWith(res, ERROR_MESSAGES.INVALID_ID_FORMAT, 400);
    });

    it("handles ValidationError", () => {
        const err = { name: "ValidationError", message: "bad" } as any;
        (ResponseManager.error as any).mockReturnValue("response");
        errorHandler(err, req, res, next);
        expect(ResponseManager.error).toHaveBeenCalledWith(res, ERROR_MESSAGES.VALIDATION_ERROR, 400);
    });

    it("handles JWT errors", () => {
        let err = { name: "JsonWebTokenError" } as any;
        (ResponseManager.error as any).mockReturnValue("response");
        errorHandler(err, req, res, next);
        expect(ResponseManager.error).toHaveBeenCalledWith(res, ERROR_MESSAGES.AUTH_INVALID_TOKEN, 401);
        err = { name: "TokenExpiredError" } as any;
        errorHandler(err, req, res, next);
        expect(ResponseManager.error).toHaveBeenCalledWith(res, ERROR_MESSAGES.AUTH_TOKEN_EXPIRED, 401);
    });

    it("handles default", () => {
        const err = { name: "Other", message: "fail", stack: "s" } as any;
        (ResponseManager.error as any).mockReturnValue("x");
        process.env.NODE_ENV = "development";
        errorHandler(err, req, res, next);
        expect(ResponseManager.error).toHaveBeenCalledWith(res, "fail", 500);
    });
});
