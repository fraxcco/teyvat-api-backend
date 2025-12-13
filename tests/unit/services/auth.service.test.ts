import "reflect-metadata";
import { container } from "../../../src/shared/providers/container";
import { AuthService } from "../../../src/modules/auth/auth.service";

describe("AuthService", () => {
    let authService: AuthService;

    beforeEach(() => {
        authService = container.resolve(AuthService);
    });

    describe("register", () => {
        it("should create a new user and return tokens", async () => {
            const dto = {
                email: `test-123@example.com`,
                username: `testuser-123`,
                password: "password123",
                role: "user" as const,
            };

            const result = await authService.register(dto);

            expect(result).toHaveProperty("user");
            expect(result).toHaveProperty("accessToken");
            expect(result).toHaveProperty("refreshToken");
            expect(result.user.email).toBe(dto.email);
            expect(result.user.username).toBe(dto.username);
        });

        it("should throw error if email already exists", async () => {
            const dto = {
                email: `duplicate-123@example.com`,
                username: `duplicate-123`,
                password: "password123",
                role: "user" as const,
            };

            await authService.register(dto);

            await expect(authService.register(dto)).rejects.toThrow("Email or username already in use");
        });
    });

    describe("login", () => {
        it("should login with valid credentials", async () => {
            const registerDto = {
                email: `login-1234@example.com`,
                username: `loginuser-1234`,
                password: "password123",
                role: "user" as const,
            };

            await authService.register(registerDto);

            const loginDto = {
                email: registerDto.email,
                password: "password123",
            };

            const result = await authService.login(loginDto);

            expect(result).toHaveProperty("user");
            expect(result).toHaveProperty("accessToken");
            expect(result).toHaveProperty("refreshToken");
        });

        it("should throw error with invalid credentials", async () => {
            const loginDto = {
                email: "nonexistent@example.com",
                password: "wrongpassword",
            };

            await expect(authService.login(loginDto)).rejects.toThrow("Invalid credentials");
        });
    });
});
