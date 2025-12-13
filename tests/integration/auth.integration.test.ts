import request from "supertest";
import app from "../../src/shared/providers/app";
import { createTestUser } from "../fixtures/users.fixture";

describe("Auth Integration Tests", () => {
    describe("POST /v1/auth/register", () => {
        it("should register a new user", async () => {
            const response = await request(app).post("/v1/auth/register").send({
                email: "newuser@example.com",
                username: "newuser",
                password: "password123",
            });

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data).toHaveProperty("accessToken");
            expect(response.body.data).toHaveProperty("refreshToken");
        });

        it("should return 400 for duplicate email", async () => {
            const user = await createTestUser();

            const response = await request(app).post("/v1/auth/register").send({
                email: user.email,
                username: "different",
                password: "password123",
            });

            expect(response.status).toBe(400);
        });
    });

    describe("POST /v1/auth/login", () => {
        it("should login with valid credentials", async () => {
            const user = await createTestUser({ password: "password123" });

            const response = await request(app).post("/v1/auth/login").send({
                email: user.email,
                password: "password123",
            });

            expect(response.status).toBe(200);
            expect(response.body.data).toHaveProperty("accessToken");
        });

        it("should return 401 for invalid credentials", async () => {
            const response = await request(app).post("/v1/auth/login").send({
                email: "nonexistent@example.com",
                password: "wrongpassword",
            });

            expect(response.status).toBe(401);
        });
    });
});
