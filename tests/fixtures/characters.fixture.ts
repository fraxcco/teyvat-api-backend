import { Character, ICharacter } from "../../src/modules/characters/character.model";

export const createTestCharacter = async (overrides: Partial<ICharacter> = {}): Promise<ICharacter> => {
    const defaultCharacter = {
        id: `test-char-${Date.now()}`,
        name: "Test Character",
        title: "Test Title",
        body: "Medium",
        gender: "Female",
        element: "Pyro",
        weapon: "Sword",
        region: "Mondstadt",
        roles: ["DPS"],
        rarity: 5,
        namecard: "Test Namecard",
        specialDish: "Test Dish",
        affiliation: ["Test Affiliation"],
        birthday: new Date("2000-01-01"),
        releaseDate: new Date("2020-09-28"),
        versionAdded: "1.0",
        description: "Test description",
        constellations: {
            name: "Test Constellation",
            levels: [],
        },
        skillTalents: {
            normalAttack: { name: "Normal", description: "Test" },
            chargedAttack: { name: "Charged", description: "Test" },
            plungingAttack: { name: "Plunging", description: "Test" },
            elementalSkill: { name: "Skill", description: "Test", cooldown: 6 },
            elementalBurst: { name: "Burst", description: "Test", energyCost: 60, cooldown: 15 },
        },
        passiveTalents: {
            first: { name: "Passive 1", description: "Test" },
            second: { name: "Passive 2", description: "Test" },
            utility: { name: "Utility", description: "Test" },
        },
        ascensionStats: {
            hpPercentage: 0,
            atkPercentage: 0,
            defPercentage: 0,
            subStat: { name: "CRIT Rate", value: 0 },
        },
        ascensionMaterials: {
            level20: [],
            level40: [],
            level50: [],
            level60: [],
            level70: [],
            level80: [],
        },
        images: {
            icon: "",
            card: "",
            splash: "",
            namecard: "",
            constellation: "",
        },
        ...overrides,
    };

    const character = new Character(defaultCharacter);
    await character.save();
    return character;
};
