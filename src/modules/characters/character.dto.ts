import { z } from "zod";
import { ZodCaseInsensitive } from "../../shared/utils/ZodCaseInsensitive";
import { VALID_ELEMENTS, VALID_REGIONS, VALID_SORT_FIELDS, VALID_WEAPONS } from "../../shared/constants/characters";

export const CharacterQuerySchema = z.object({
    page: z.coerce.number().int().min(1).max(100).default(1),
    limit: z.coerce.number().int().min(1).max(1000).default(100),
    element: ZodCaseInsensitive(VALID_ELEMENTS).optional(),
    weapon: ZodCaseInsensitive(VALID_WEAPONS).optional(),
    region: ZodCaseInsensitive(VALID_REGIONS).optional(),
    rarity: z.coerce.number().int().min(4).max(5).optional(),
    sortBy: ZodCaseInsensitive(VALID_SORT_FIELDS).default("name"),
    sortOrder: ZodCaseInsensitive(["asc", "desc"]).default("asc"),
    details: ZodCaseInsensitive(["true", "false"]).default("false"),
});

export type CharacterQueryDto = z.infer<typeof CharacterQuerySchema>;
