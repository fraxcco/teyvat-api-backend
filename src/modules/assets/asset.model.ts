import mongoose, { Schema, Document } from "mongoose";

export type AssetCategory = "character" | "artifact";

export type CharacterAssetType = "card" | "icon" | "splash" | "namecard" | "constellation";
export type ArtifactAssetType = "flower" | "plume" | "sands" | "goblet" | "circlet";

export type AssetType = CharacterAssetType | ArtifactAssetType;

export interface IAsset extends Document {
    category: AssetCategory;
    entityId: string;
    type: AssetType;
    data: Buffer;
    contentType: string;
}

const CHARACTER_ASSET_TYPES: CharacterAssetType[] = ["card", "icon", "splash", "namecard", "constellation"];
const ARTIFACT_ASSET_TYPES: ArtifactAssetType[] = ["flower", "plume", "sands", "goblet", "circlet"];
const ALL_ASSET_TYPES: AssetType[] = [...CHARACTER_ASSET_TYPES, ...ARTIFACT_ASSET_TYPES];

const AssetSchema: Schema = new Schema(
    {
        category: {
            type: String,
            required: true,
            enum: ["character", "artifact"],
            index: true,
        },
        entityId: {
            type: String,
            required: true,
            index: true,
        },
        type: {
            type: String,
            required: true,
            enum: ALL_ASSET_TYPES,
        },
        data: {
            type: Buffer,
            required: true,
        },
        contentType: {
            type: String,
            required: true,
            default: "image/webp",
        },
    },
    { timestamps: true, _id: false, versionKey: false },
);

AssetSchema.index({ category: 1, entityId: 1, type: 1 }, { unique: true });

AssetSchema.statics.findByEntity = function (category: AssetCategory, entityId: string) {
    return this.find({ category, entityId });
};

AssetSchema.statics.findAsset = function (category: AssetCategory, entityId: string, type: AssetType) {
    return this.findOne({ category, entityId, type });
};

export interface IAssetModel extends mongoose.Model<IAsset> {
    findByEntity(category: AssetCategory, entityId: string): Promise<IAsset[]>;
    findAsset(category: AssetCategory, entityId: string, type: AssetType): Promise<IAsset | null>;
}

export const Asset = mongoose.model<IAsset, IAssetModel>("Asset", AssetSchema);

export { CHARACTER_ASSET_TYPES, ARTIFACT_ASSET_TYPES, ALL_ASSET_TYPES };
