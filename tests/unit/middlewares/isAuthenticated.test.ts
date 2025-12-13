import { requireUserAuth } from "../../../src/shared/middlewares/requireAuth";
import { ERROR_MESSAGES } from "../../../src/shared/constants/errors";
import config from "../../../src/config";
import jwt from "jsonwebtoken";

describe("isAuthenticated Middleware", () => {
    let req: any;
    let res: any;
    let next: jest.Mock;

    beforeEach(() => {
        req = {
            headers: {},
        };

        res = {};
        next = jest.fn();
    });

    it("should set userId on valid token", async () => {
        const token = jwt.sign({ id: "user123" }, config.jwtSecret);
        req.headers.authorization = `Bearer ${token}`;

        await requireUserAuth(req, res, next);
        expect(req.userId).toBe("user123");
        expect(next).toHaveBeenCalled();
    });

    it("should throw error if no token provided", async () => {
        await expect(requireUserAuth(req, res, next)).rejects.toThrow(ERROR_MESSAGES.AUTH_REQUIRED);
    });

    it("should throw error if token is invalid", async () => {
        req.headers.authorization = "Bearer invalidtoken";

        await expect(requireUserAuth(req, res, next)).rejects.toThrow();
    });
});
