import { z } from "zod";

export const ZodCaseInsensitive = <T extends string>(values: readonly T[]) => {
    return z.preprocess((val) => {
        if (typeof val !== "string") return val;
        return values.find((v) => v.toLowerCase() === val.toLowerCase()) || val;
    }, z.enum(values as [T, ...T[]]));
};