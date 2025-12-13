import request from "supertest";
import app from "../../src/shared/providers/app";
import { container } from "tsyringe";

jest.mock("../../src/modules/auth/auth.service", () => {
    return {
        AuthService: jest.fn().mockImplementation(() => {
            return {
                findUserByApiKey: jest.fn().mockResolvedValue("mock-user-id-for-test"),
            };
        }),
    };
});

beforeAll(() => {
    container.clearInstances();
});

describe("Characters Integration Tests", () => {
    describe("GET /v1/characters", () => {
        it("should return 200 status", async () => {
            const response = await request(app).get("/v1/characters")

            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
        });

        it("should return data array", async () => {
            const response = await request(app).get("/v1/characters")

            expect(Array.isArray(response.body.data)).toBe(true);
        });

        it("should include meta pagination info", async () => {
            const response = await request(app).get("/v1/characters")

            expect(response.body.meta).toBeDefined();
            expect(response.body.meta).toHaveProperty("total");
            expect(response.body.meta).toHaveProperty("page");
            expect(response.body.meta).toHaveProperty("limit");
        });

        it("should return a data array with details", async () => {
            const response = await request(app).get("/v1/characters?details=true")

            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data[0].id).toBe("aino")
            expect(response.body.data[0].name).toBe("Aino")
            expect(response.body.data[1].id).toBe("albedo")
            expect(response.body.data[1].name).toBe("Albedo")
        });
    });

    describe("GET /v1/characters/:id", () => {
        it("should return error for non-existent character", async () => {
            const response = await request(app).get("/v1/characters/totally-nonexistent-xyz-999")

            expect(response.status).toBe(404);
            expect(response.body.success).toBe(false);
        });

        it("should return a character with the correct data", async () => {
            const response = await request(app).get("/v1/characters/furina")

            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.id).toBe("furina")
            expect(response.body.data.name).toBe("Furina")
            expect(response.body.data.title).toBe("Endless Solo of Solitude")
        });
    });
});
