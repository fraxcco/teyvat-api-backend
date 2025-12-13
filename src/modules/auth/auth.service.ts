import { injectable } from "tsyringe";
import { AppError } from "../../shared/providers/presentation/AppError";
import { ERROR_MESSAGES } from "../../shared/constants/errors";
import { IUser, User } from "../users/user.model";
import { LoginDto, RegisterDto, RefreshTokenDto } from "./auth.dto";
import config from "../../config";
import jwt from "jsonwebtoken";

interface AuthResponse {
    user: IUser;
    accessToken: string;
    refreshToken: string;
}

@injectable()
export class AuthService {
    public async register(dto: RegisterDto): Promise<AuthResponse> {
        const existingUser = await User.findOne({ $or: [{ email: dto.email }, { username: dto.username }] });

        if (existingUser) {
            throw new AppError(ERROR_MESSAGES.EMAIL_OR_USERNAME_IN_USE, 400);
        }

        const user = await User.create(dto);

        const accessToken = this.createAccessToken(user._id.toString());
        const refreshToken = await this.createRefreshToken(user._id.toString());

        return { user, accessToken, refreshToken };
    }

    public async login(dto: LoginDto): Promise<AuthResponse> {
        const query = dto.email ? { email: dto.email } : { username: dto.username };
        const user = await User.findOne(query).select("+password");

        const dummyHash = "$2b$12$K1wbsaGYki.6OVXWqxq5QeIX31RxmvKfLVBpG2Ld8Yx3jN1YqZGHi";
        const isValid = user ? await user.comparePassword(dto.password) : await import("bcrypt").then((bcrypt) => bcrypt.compare(dto.password, dummyHash));

        if (!user || !isValid) {
            throw new AppError(ERROR_MESSAGES.AUTH_INVALID_CREDENTIALS, 401);
        }

        const accessToken = this.createAccessToken(user._id.toString());
        const refreshToken = await this.createRefreshToken(user._id.toString());

        return { user, accessToken, refreshToken };
    }

    public async refreshAccessToken(dto: RefreshTokenDto): Promise<{ accessToken: string; refreshToken: string }> {
        const hashedToken = User.hashToken(dto.refreshToken);

        const user = await User.findOne({
            "refreshToken.token": hashedToken,
            "refreshToken.expiresAt": { $gt: new Date() },
        });

        if (!user) {
            throw new AppError(ERROR_MESSAGES.REFRESH_TOKEN_INVALID, 401);
        }

        const accessToken = this.createAccessToken(user._id.toString());
        const newRefreshToken = await this.createRefreshToken(user._id.toString());

        return { accessToken, refreshToken: newRefreshToken };
    }

    public async logout(dto: RefreshTokenDto): Promise<void> {
        const hashedToken = User.hashToken(dto.refreshToken);

        await User.updateOne({ "refreshToken.token": hashedToken }, { $unset: { refreshToken: 1 } });
    }

    public async generateApiKey(userId: string): Promise<string> {
        const apiKey = User.generateApiKey();
        const result = await User.updateOne({ _id: userId }, { apiKey });

        if (result.matchedCount === 0) {
            throw new AppError(ERROR_MESSAGES.USER_NOT_FOUND, 404);
        }

        return apiKey;
    }

    public async getApiKey(userId: string): Promise<string | null> {
        const user = await User.findById(userId);

        if (!user) {
            throw new AppError(ERROR_MESSAGES.USER_NOT_FOUND, 404);
        }

        if (!user.apiKey) {
            return null;
        }

        return user.apiKey;
    }

    public async revokeApiKey(userId: string): Promise<void> {
        const result = await User.updateOne({ _id: userId }, { $unset: { apiKey: 1 } });

        if (result.matchedCount === 0) {
            throw new AppError(ERROR_MESSAGES.USER_NOT_FOUND, 404);
        }
    }

    public async findUserByApiKey(apiKey: string): Promise<string | null> {
        const user = await User.findOne({ apiKey });
        return user ? user._id.toString() : null;
    }

    private createAccessToken(userId: string): string {
        return jwt.sign({ id: userId }, config.jwtSecret, { expiresIn: config.accessTokenExpiry } as jwt.SignOptions);
    }

    private async createRefreshToken(userId: string): Promise<string> {
        const token = User.generateToken();
        const hashedToken = User.hashToken(token);

        const expiresAt = new Date();
        const expiryDays = parseInt(config.refreshTokenExpiry) || 7;
        expiresAt.setDate(expiresAt.getDate() + expiryDays);

        await User.updateOne({ _id: userId }, { refreshToken: { token: hashedToken, expiresAt } });

        return token;
    }
}
