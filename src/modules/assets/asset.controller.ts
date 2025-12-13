import { injectable } from "tsyringe";
import { Request, Response, NextFunction } from "express";
import { ERROR_MESSAGES } from "../../shared/constants/errors";
import { AppError } from "../../shared/providers/presentation/AppError";
import { Asset, CHARACTER_ASSET_TYPES, ARTIFACT_ASSET_TYPES, CharacterAssetType, ArtifactAssetType } from "./asset.model";
import config from "../../config";

@injectable()
export class AssetController {
    public async getCharacterAsset(req: Request, res: Response, next: NextFunction) {
        const id = req.params.id;
        const type = req.params.type;

        if (!id || !type) {
            return next(new AppError(ERROR_MESSAGES.MISSING_REQUIRED_PARAMS, 400));
        }

        if (!CHARACTER_ASSET_TYPES.includes(type as unknown as CharacterAssetType)) {
            return next(new AppError(`${ERROR_MESSAGES.INVALID_ASSET_TYPE}. Valid types: ${CHARACTER_ASSET_TYPES.join(", ")}`, 400));
        }

        const asset = await Asset.findAsset("character" as const, id, type as unknown as CharacterAssetType);

        if (!asset) {
            return next(new AppError(ERROR_MESSAGES.ASSET_NOT_FOUND, 404));
        }

        res.set("Content-Type", asset.contentType);
        res.set("Cache-Control", `public, max-age=${config.cacheTTLAsset}`);

        return res.send(asset.data);
    }

    public async getArtifactAsset(req: Request, res: Response, next: NextFunction) {
        const id = req.params.id;
        const type = req.params.type;

        if (!id || !type) {
            return next(new AppError(ERROR_MESSAGES.MISSING_REQUIRED_PARAMS, 400));
        }

        if (!ARTIFACT_ASSET_TYPES.includes(type as unknown as ArtifactAssetType)) {
            return next(new AppError(`${ERROR_MESSAGES.INVALID_ASSET_TYPE}. Valid types: ${ARTIFACT_ASSET_TYPES.join(", ")}`, 400));
        }

        const asset = await Asset.findAsset("artifact" as const, id, type as unknown as ArtifactAssetType);

        if (!asset) {
            return next(new AppError(ERROR_MESSAGES.ASSET_NOT_FOUND, 404));
        }

        res.set("Content-Type", asset.contentType);
        res.set("Cache-Control", `public, max-age=${config.cacheTTLAsset}`);

        return res.send(asset.data);
    }
}
