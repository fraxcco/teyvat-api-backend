import mongoose, { Schema, Document, Model } from "mongoose";
import config from "../../config";
import crypto from "crypto";
import bcrypt from "bcrypt";

export interface IRefreshToken {
    token: string;
    expiresAt: Date;
}

export interface IUser extends Document {
    email: string;
    username: string;
    password?: string;
    apiKey?: string;
    refreshToken?: IRefreshToken;
    comparePassword(candidate: string): Promise<boolean>;
}

export interface IUserModel extends Model<IUser> {
    hashToken(token: string): string;
    generateToken(): string;
    generateApiKey(): string;
}

const UserSchema: Schema = new Schema(
    {
        email: { type: String, required: true, unique: true },
        username: { type: String, required: true, unique: true },
        password: { type: String, select: false },
        apiKey: { type: String, unique: true, sparse: true, index: true },
        refreshToken: { token: String, expiresAt: Date },
    },
    { versionKey: false, timestamps: true },
);

UserSchema.pre<IUser>("save", async function () {
    if (!this.isModified("password") || !this.password) return;
    this.password = await bcrypt.hash(this.password, config.bcryptRounds);
});

UserSchema.methods.comparePassword = async function (candidate: string): Promise<boolean> {
    if (!this.password) return false;
    return bcrypt.compare(candidate, this.password);
};

UserSchema.statics.hashToken = function (token: string): string {
    return crypto.createHash("sha256").update(token).digest("hex");
};

UserSchema.statics.generateToken = function (): string {
    return crypto.randomBytes(32).toString("hex");
};

UserSchema.statics.generateApiKey = function (): string {
    return crypto.randomBytes(32).toString("hex");
};

export const User = mongoose.model<IUser, IUserModel>("User", UserSchema);
