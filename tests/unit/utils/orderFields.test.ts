import { orderFields, orderCharacterFields, orderArtifactFields } from "../../../src/shared/utils/orderFields";

describe("orderFields Utils", () => {
    describe("orderFields", () => {
        it("should return input if not an object", () => {
            expect(orderFields(null, [])).toBeNull();
            expect(orderFields("string", [])).toBe("string");
            expect(orderFields(123, [])).toBe(123);
            expect(orderFields(undefined, [])).toBeUndefined();
        });

        it("should return input if array", () => {
            const arr = [1, 2, 3];
            expect(orderFields(arr, [])).toBe(arr);
        });

        it("should order fields based on provided order array", () => {
            const input = { c: 3, a: 1, b: 2 };
            const order = ["a", "b", "c"];

            const result = orderFields(input, order);
            const keys = Object.keys(result as Record<string, unknown>);

            expect(result).toEqual(input);
            expect(keys).toEqual(["a", "b", "c"]);
        });

        it("should preserve fields not in order array at the end", () => {
            const input = { z: 9, a: 1, y: 8 };
            const order = ["a"];

            const result = orderFields(input, order);
            const keys = Object.keys(result as Record<string, unknown>);

            expect(keys[0]).toBe("a");
            expect(keys).toEqual(expect.arrayContaining(["a", "z", "y"]));
            expect(result).toEqual(input);
        });
    });

    describe("orderCharacterFields", () => {
        it("should order character fields correctly", () => {
            const char = { id: "1", vision: "Pyro", name: "Diluc", ignored: true };
            const result = orderCharacterFields(char);
            const keys = Object.keys(result as Record<string, unknown>);

            expect(keys[0]).toBe("id");
            expect(keys[1]).toBe("name");
            expect(result).toEqual(char);
        });
    });

    describe("orderArtifactFields", () => {
        it("should order artifact fields correctly", () => {
            const art = { id: "1", rarity: 5, name: "Glad", ignored: true };
            const result = orderArtifactFields(art);
            const keys = Object.keys(result as Record<string, unknown>);

            expect(keys[0]).toBe("id");
            expect(keys[1]).toBe("name");
            expect(result).toEqual(art);
        });
    });
});
