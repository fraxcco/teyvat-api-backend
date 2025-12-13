import { Request, Response } from "express";

jest.mock("../../../src/modules/assets/asset.model", () => {
    return {
        Asset: {
            findAsset: jest.fn(),
        },
        CHARACTER_ASSET_TYPES: ["icon", "sideIcon"],
        ARTIFACT_ASSET_TYPES: ["flower", "plume"],
    };
});

import { Asset } from "../../../src/modules/assets/asset.model";
import { AssetController } from "../../../src/modules/assets/asset.controller";
import { AppError } from "../../../src/shared/providers/presentation/AppError";
import { ERROR_MESSAGES } from "../../../src/shared/constants/errors";
import config from "../../../src/config";

describe("AssetController", () => {
    let assetController: AssetController;
    let req: Partial<Request>;
    let res: Partial<Response>;
    let next: jest.Mock;
    let mockFindAsset: jest.Mock;

    beforeEach(() => {
        assetController = new AssetController();
        req = {
            params: {},
        };
        res = {
            set: jest.fn(),
            send: jest.fn(),
        };
        next = jest.fn();
        jest.clearAllMocks();

        mockFindAsset = Asset.findAsset as jest.Mock;
    });

    describe("getCharacterAsset", () => {
        it("should serve valid character asset with correct headers", async () => {
            req.params = { id: "char1", type: "icon" };
            const mockAsset = {
                contentType: "image/png",
                data: Buffer.from("fake-image"),
            };
            mockFindAsset.mockResolvedValue(mockAsset);

            await assetController.getCharacterAsset(req as Request, res as Response, next);

            expect(mockFindAsset).toHaveBeenCalledWith("character", "char1", "icon");
            expect(res.set).toHaveBeenCalledWith("Content-Type", "image/png");
            expect(res.set).toHaveBeenCalledWith("Cache-Control", `public, max-age=${config.cacheTTLAsset}`);
            expect(res.send).toHaveBeenCalledWith(mockAsset.data);
            expect(next).not.toHaveBeenCalled();
        });

        it("should return 400 for missing params", async () => {
            req.params = { id: "char1" };

            await assetController.getCharacterAsset(req as Request, res as Response, next);

            expect(next).toHaveBeenCalledWith(expect.any(AppError));
            expect(next.mock.calls[0][0].message).toBe(ERROR_MESSAGES.MISSING_REQUIRED_PARAMS);
            expect(next.mock.calls[0][0].statusCode).toBe(400);
        });

        it("should return 400 for invalid asset type", async () => {
            req.params = { id: "char1", type: "invalid-type" };

            await assetController.getCharacterAsset(req as Request, res as Response, next);

            expect(next).toHaveBeenCalledWith(expect.any(AppError));
            expect(next.mock.calls[0][0].message).toContain(ERROR_MESSAGES.INVALID_ASSET_TYPE);
            expect(next.mock.calls[0][0].statusCode).toBe(400);
        });

        it("should return 404 if asset not found", async () => {
            req.params = { id: "char1", type: "icon" };
            mockFindAsset.mockResolvedValue(null);

            await assetController.getCharacterAsset(req as Request, res as Response, next);

            expect(next).toHaveBeenCalledWith(expect.any(AppError));
            expect(next.mock.calls[0][0].message).toBe(ERROR_MESSAGES.ASSET_NOT_FOUND);
            expect(next.mock.calls[0][0].statusCode).toBe(404);
        });
    });

    describe("getArtifactAsset", () => {
        it("should serve valid artifact asset with correct headers", async () => {
            req.params = { id: "art1", type: "flower" };
            const mockAsset = {
                contentType: "image/jpeg",
                data: Buffer.from("fake-art-image"),
            };
            mockFindAsset.mockResolvedValue(mockAsset);

            await assetController.getArtifactAsset(req as Request, res as Response, next);

            expect(mockFindAsset).toHaveBeenCalledWith("artifact", "art1", "flower");
            expect(res.set).toHaveBeenCalledWith("Content-Type", "image/jpeg");
            expect(res.send).toHaveBeenCalledWith(mockAsset.data);
        });

        it("should return 400 for missing params", async () => {
            req.params = { type: "flower" };

            await assetController.getArtifactAsset(req as Request, res as Response, next);

            expect(next).toHaveBeenCalledWith(expect.any(AppError));
            expect(next.mock.calls[0][0].message).toBe(ERROR_MESSAGES.MISSING_REQUIRED_PARAMS);
        });

        it("should return 400 for invalid asset type", async () => {
            req.params = { id: "art1", type: "invalid-art-type" };

            await assetController.getArtifactAsset(req as Request, res as Response, next);

            expect(next).toHaveBeenCalledWith(expect.any(AppError));
            expect(next.mock.calls[0][0].message).toContain(ERROR_MESSAGES.INVALID_ASSET_TYPE);
        });

        it("should return 404 if asset not found", async () => {
            req.params = { id: "art1", type: "flower" };
            mockFindAsset.mockResolvedValue(null);

            await assetController.getArtifactAsset(req as Request, res as Response, next);

            expect(next).toHaveBeenCalledWith(expect.any(AppError));
            expect(next.mock.calls[0][0].message).toBe(ERROR_MESSAGES.ASSET_NOT_FOUND);
        });
    });
});
