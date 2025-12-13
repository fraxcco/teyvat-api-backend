import mongoose, { Schema, Document } from "mongoose";

export interface ICharacter extends Document {
    id: string;
    name: string;
    title: string;
    body: string;
    gender: string;
    element: string;
    weapon: string;
    region: string;
    roles: string[];
    rarity: number;
    namecard: string;
    specialDish: string;
    affiliation: string[];
    birthday: Date;
    releaseDate: Date;
    versionAdded: string;
    description: string;
    constellations: {
        name: string;
        levels: { level: number; name: string; description: string }[];
    };
    skillTalents: {
        normalAttack: { name: string; description: string };
        chargedAttack: { name: string; description: string };
        plungingAttack: { name: string; description: string };
        elementalSkill: { name: string; description: string; cooldown: number; duration?: number };
        elementalBurst: { name: string; description: string; energyCost?: number; cooldown: number; duration?: number };
    };
    passiveTalents: {
        first: { name: string; description: string };
        second: { name: string; description: string };
        special?: { name: string; description: string };
        utility: { name: string; description: string };
    };
    ascensionStats: {
        hpPercentage: number;
        atkPercentage: number;
        defPercentage: number;
        subStat: { name: string; value: number };
    };
    ascensionMaterials: {
        level20: { name: string; value: number }[];
        level40: { name: string; value: number }[];
        level50: { name: string; value: number }[];
        level60: { name: string; value: number }[];
        level70: { name: string; value: number }[];
        level80: { name: string; value: number }[];
    };
    images: {
        card: string;
        icon: string;
        splash: string;
        namecard: string;
        constellation: string;
    };
}

const CharacterSchema: Schema = new Schema(
    {
        id: { type: String, required: true, unique: true },
        name: { type: String, required: true, unique: true },
        title: { type: String },
        body: { type: String, enum: ["Short", "Medium", "Tall"] },
        gender: { type: String, enum: ["Male", "Female"] },
        element: { type: String, enum: ["Anemo", "Geo", "Electro", "Hydro", "Dendro", "Pyro", "Cryo", "Unknown"] },
        weapon: { type: String, enum: ["Sword", "Bow", "Catalyst", "Claymore", "Polearm"] },
        region: { type: String, enum: ["Mondstadt", "Liyue", "Inazuma", "Sumeru", "Fontaine", "Natlan", "Nod-Krai", "Snezhnaya", "Unknown"] },
        roles: [{ type: String, enum: ["Off-Field", "On-Field", "DPS", "Support", "Survivability"] }],
        rarity: { type: Number, min: 4, max: 5 },
        namecard: { type: String },
        specialDish: { type: String },
        affiliation: [{ type: String }],
        birthday: { type: Date },
        releaseDate: { type: Date },
        versionAdded: { type: String },
        description: { type: String },
        constellations: {
            name: { type: String },
            levels: [
                {
                    level: { type: Number },
                    name: { type: String },
                    description: { type: String },
                },
            ],
        },
        skillTalents: {
            normalAttack: {
                name: { type: String },
                description: { type: String },
            },
            chargedAttack: {
                name: { type: String },
                description: { type: String },
            },
            plungingAttack: {
                name: { type: String },
                description: { type: String },
            },
            elementalSkill: {
                name: { type: String },
                description: { type: String },
                cooldown: { type: Number },
                duration: { type: Number },
            },
            elementalBurst: {
                name: { type: String },
                description: { type: String },
                energyCost: { type: Number },
                cooldown: { type: Number },
                duration: { type: Number },
            },
        },
        passiveTalents: {
            first: {
                name: { type: String },
                description: { type: String },
            },
            second: {
                name: { type: String },
                description: { type: String },
            },
            special: {
                name: { type: String },
                description: { type: String },
            },
            utility: {
                name: { type: String },
                description: { type: String },
            },
        },
        ascensionStats: {
            hpPercentage: { type: Number },
            atkPercentage: { type: Number },
            defPercentage: { type: Number },
            subStat: {
                name: { type: String },
                value: { type: Number },
            },
        },
        ascensionMaterials: {
            level20: [{ name: String, value: Number }],
            level40: [{ name: String, value: Number }],
            level50: [{ name: String, value: Number }],
            level60: [{ name: String, value: Number }],
            level70: [{ name: String, value: Number }],
            level80: [{ name: String, value: Number }],
        },
        images: {
            card: { type: String },
            icon: { type: String },
            splash: { type: String },
            namecard: { type: String },
            constellation: { type: String },
        },
    },
    { _id: false, versionKey: false },
);

CharacterSchema.index({ name: "text", title: "text" });
CharacterSchema.index({ element: 1, name: 1 });
CharacterSchema.index({ weapon: 1, name: 1 });
CharacterSchema.index({ region: 1, name: 1 });
CharacterSchema.index({ rarity: -1, name: 1 });
CharacterSchema.index({ releaseDate: -1, name: 1 });
CharacterSchema.index({ element: 1, weapon: 1, name: 1 });

export const Character = mongoose.model<ICharacter>("Character", CharacterSchema);
