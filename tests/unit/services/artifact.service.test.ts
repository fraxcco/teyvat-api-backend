import config from "../../../src/config";
import { Artifact } from "../../../src/modules/artifacts/artifact.model";
import { ArtifactService } from "../../../src/modules/artifacts/artifact.service";
import { orderArtifactFields } from "../../../src/shared/utils/orderFields";

jest.mock("../../../src/modules/artifacts/artifact.model");
jest.mock("../../../src/shared/utils/orderFields");

describe("ArtifactService", () => {
    let artifactService: ArtifactService;
    let mockFind: jest.Mock;
    let mockFindOne: jest.Mock;
    let mockOrderArtifactFields: jest.Mock;
    let mockSelect: jest.Mock;
    let mockSort: jest.Mock;
    let mockSkip: jest.Mock;
    let mockLimit: jest.Mock;
    let mockExec: jest.Mock;
    let mockCountDocuments: jest.Mock;

    beforeEach(() => {
        artifactService = new ArtifactService();
        mockOrderArtifactFields = orderArtifactFields as unknown as jest.Mock;

        jest.clearAllMocks();

        mockSelect = jest.fn().mockReturnThis();
        mockSort = jest.fn().mockReturnThis();
        mockSkip = jest.fn().mockReturnThis();
        mockLimit = jest.fn().mockReturnThis();
        mockExec = jest.fn();

        mockFind = Artifact.find as jest.Mock;
        mockFind.mockReturnValue({
            select: mockSelect,
            sort: mockSort,
            skip: mockSkip,
            limit: mockLimit,
            exec: mockExec,
        });

        mockFindOne = Artifact.findOne as jest.Mock;
        mockCountDocuments = Artifact.countDocuments as jest.Mock;
    });

    describe("findAll", () => {
        const defaultQuery = {
            page: 1,
            limit: 100,
            sortBy: "name",
            sortOrder: "asc",
            details: "false",
        } as any;

        it("should return paginated list of artifact IDs (default behavior)", async () => {
            const mockData = [{ id: "artifact1" }, { id: "artifact2" }];
            mockExec.mockResolvedValue(mockData);
            mockCountDocuments.mockResolvedValue(2);

            const result = await artifactService.findAll(defaultQuery);

            expect(mockFind).toHaveBeenCalledWith({});
            expect(mockSelect).toHaveBeenCalledWith("id");
            expect(mockSort).toHaveBeenCalledWith({ name: 1 });
            expect(mockSkip).toHaveBeenCalledWith(0);
            expect(mockLimit).toHaveBeenCalledWith(config.defaultLimit);
            expect(result).toEqual({
                data: ["artifact1", "artifact2"],
                meta: expect.objectContaining({
                    total: 2,
                    page: config.defaultPage,
                    limit: config.defaultLimit,
                    totalPages: 1,
                }),
            });
        });

        it("should return detailed list when details=true", async () => {
            const mockData = [{ id: "artifact1", name: "Artifact 1" }];
            const mockOrderedData = { id: "artifact1", name: "Artifact 1", ordered: true };
            mockExec.mockResolvedValue(mockData);
            mockCountDocuments.mockResolvedValue(1);
            mockOrderArtifactFields.mockReturnValue(mockOrderedData);

            const result = await artifactService.findAll({ ...defaultQuery, details: "true" });

            expect(mockSelect).not.toHaveBeenCalledWith("id");
            expect(mockOrderArtifactFields).toHaveBeenCalledWith(mockData[0]);
            expect(result.data).toEqual([mockOrderedData]);
        });

        it("should filter by rarity and domain", async () => {
            const query = { ...defaultQuery, rarity: 5, domain: "Domain A" };
            mockExec.mockResolvedValue([]);
            mockCountDocuments.mockResolvedValue(0);

            await artifactService.findAll(query);

            expect(mockFind).toHaveBeenCalledWith({
                rarity: 5,
                domain: { $regex: "Domain A", $options: "i" },
            });
        });

        it("should handle pagination (page 2)", async () => {
            const query = { ...defaultQuery, page: 2, limit: 10 };
            mockExec.mockResolvedValue([]);
            mockCountDocuments.mockResolvedValue(20);

            await artifactService.findAll(query);

            expect(mockSkip).toHaveBeenCalledWith(10);
            expect(mockLimit).toHaveBeenCalledWith(10);
        });
    });

    describe("findOne", () => {
        it("should return ordered artifact if found", async () => {
            const mockArtifact = { id: "artifact1", name: "Artifact 1" };
            const mockOrderedArtifact = { ...mockArtifact, ordered: true };

            const mockFindOneSelect = jest.fn().mockResolvedValue(mockArtifact);
            mockFindOne.mockReturnValue({ select: mockFindOneSelect });

            mockOrderArtifactFields.mockReturnValue(mockOrderedArtifact);

            const result = await artifactService.findOne("artifact1");

            expect(mockFindOne).toHaveBeenCalledWith({ id: "artifact1" });
            expect(mockFindOneSelect).toHaveBeenCalledWith("-_id");
            expect(mockOrderArtifactFields).toHaveBeenCalledWith(mockArtifact);
            expect(result).toEqual(mockOrderedArtifact);
        });

        it("should return null if not found", async () => {
            const mockFindOneSelect = jest.fn().mockResolvedValue(null);
            mockFindOne.mockReturnValue({ select: mockFindOneSelect });

            const result = await artifactService.findOne("nonexistent");

            expect(result).toBeNull();
        });
    });
});
