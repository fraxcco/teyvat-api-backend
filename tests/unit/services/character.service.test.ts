import { Character } from "../../../src/modules/characters/character.model";
import { CharacterService } from "../../../src/modules/characters/character.service";
import { orderCharacterFields } from "../../../src/shared/utils/orderFields";

jest.mock("../../../src/modules/characters/character.model");
jest.mock("../../../src/shared/utils/orderFields");

describe("CharacterService", () => {
    let characterService: CharacterService;
    let mockFind: jest.Mock;
    let mockCountDocuments: jest.Mock;
    let mockFindOne: jest.Mock;

    beforeEach(() => {
        characterService = new CharacterService();
        mockFind = Character.find as jest.Mock;
        mockCountDocuments = Character.countDocuments as jest.Mock;
        mockFindOne = Character.findOne as jest.Mock;

        jest.clearAllMocks();
    });

    describe("findAll", () => {
        const defaultQuery = {
            page: 1,
            limit: 10,
            sortBy: "name",
            sortOrder: "asc",
            details: "false",
        };

        it("should return a list of character IDs by default", async () => {
            const mockCharacters = [{ id: "char1" }, { id: "char2" }];
            const mockQueryChain = {
                select: jest.fn().mockReturnThis(),
                sort: jest.fn().mockReturnThis(),
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockReturnThis(),
                exec: jest.fn().mockResolvedValue(mockCharacters),
            };
            mockFind.mockReturnValue(mockQueryChain);
            mockCountDocuments.mockResolvedValue(2);

            const result = await characterService.findAll(defaultQuery as any);

            expect(result.data).toEqual(["char1", "char2"]);
            expect(result.meta.total).toBe(2);
            expect(mockQueryChain.select).toHaveBeenCalledWith("id");
        });

        it("should return detailed objects when details=true", async () => {
            const query = { ...defaultQuery, details: "true" };
            const mockCharacters = [{ id: "char1", name: "Diluc" }];
            const mockQueryChain = {
                sort: jest.fn().mockReturnThis(),
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockReturnThis(),
                exec: jest.fn().mockResolvedValue(mockCharacters),
            };
            mockFind.mockReturnValue(mockQueryChain);
            mockCountDocuments.mockResolvedValue(1);
            (orderCharacterFields as jest.Mock).mockReturnValue({ ordered: "char" });

            const result = await characterService.findAll(query as any);

            expect(result.data).toEqual([{ ordered: "char" }]);
            expect(orderCharacterFields).toHaveBeenCalledWith(mockCharacters[0]);
            expect((mockQueryChain as any)["select"]).toBeUndefined();
        });

        it("should filter by element, weapon, region, rarity", async () => {
            const query = {
                ...defaultQuery,
                element: "Pyro",
                weapon: "Claymore",
                region: "Mondstadt",
                rarity: 5,
            };
            const mockQueryChain = {
                select: jest.fn().mockReturnThis(),
                selectReturnValue: jest.fn().mockReturnThis(),
                sort: jest.fn().mockReturnThis(),
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockReturnThis(),
                exec: jest.fn().mockResolvedValue([]),
            };
            mockFind.mockReturnValue(mockQueryChain);
            mockCountDocuments.mockResolvedValue(0);

            await characterService.findAll(query as any);

            expect(mockFind).toHaveBeenCalledWith(
                expect.objectContaining({
                    rarity: 5,
                }),
            );
            const callArgs = mockFind.mock.calls[0][0];
            expect(callArgs.element.$regex).toBeDefined();
            expect(callArgs.weapon.$regex).toBeDefined();
            expect(callArgs.region.$regex).toBeDefined();
        });

        it("should handle pagination", async () => {
            const query = { ...defaultQuery, page: 2, limit: 5 };
            const mockQueryChain = {
                select: jest.fn().mockReturnThis(),
                sort: jest.fn().mockReturnThis(),
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockReturnThis(),
                exec: jest.fn().mockResolvedValue([]),
            };
            mockFind.mockReturnValue(mockQueryChain);
            mockCountDocuments.mockResolvedValue(0);

            await characterService.findAll(query as any);

            expect(mockQueryChain.skip).toHaveBeenCalledWith(5);
            expect(mockQueryChain.limit).toHaveBeenCalledWith(5);
        });
    });

    describe("findOne", () => {
        it("should return a character if found", async () => {
            const mockChar = { id: "char1", name: "Diluc" };
            const mockQueryChain = {
                select: jest.fn().mockResolvedValue(mockChar),
            };
            mockFindOne.mockReturnValue(mockQueryChain);
            (orderCharacterFields as jest.Mock).mockReturnValue(mockChar);

            const result = await characterService.findOne("char1");

            expect(mockFindOne).toHaveBeenCalledWith({ id: "char1" });
            expect(mockQueryChain.select).toHaveBeenCalledWith("-_id");
            expect(result).toEqual(mockChar);
        });

        it("should return null if not found", async () => {
            const mockQueryChain = {
                select: jest.fn().mockResolvedValue(null),
            };
            mockFindOne.mockReturnValue(mockQueryChain);

            const result = await characterService.findOne("unknown");

            expect(result).toBeNull();
        });
    });
});
