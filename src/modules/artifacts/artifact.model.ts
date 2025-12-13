import mongoose, { Schema, Document } from "mongoose";

export interface IArtifact extends Document {
    id: string;
    name: string;
    domain: string;
    rarity: number[];
    versionAdded: string;
    setBonus: { pieces: number; description: string }[];
    images: {
        flower: string;
        plume: string;
        sands: string;
        goblet: string;
        circlet: string;
    };
}

const ArtifactSchema: Schema = new Schema(
    {
        id: { type: String, required: true, unique: true },
        name: { type: String, required: true, unique: true },
        rarity: [{ type: Number, required: true }],
        domain: { type: String, required: true },
        versionAdded: { type: String },
        setBonus: [
            {
                pieces: { type: Number, required: true },
                description: { type: String, required: true },
            },
        ],
        images: {
            flower: { type: String },
            plume: { type: String },
            sands: { type: String },
            goblet: { type: String },
            circlet: { type: String },
        },
    },
    { _id: false, versionKey: false },
);

ArtifactSchema.index({ name: "text" });
ArtifactSchema.index({ rarity: 1, name: 1 });
ArtifactSchema.index({ domain: 1, name: 1 });

export const Artifact = mongoose.model<IArtifact>("Artifact", ArtifactSchema);
