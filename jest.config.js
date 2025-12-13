module.exports = {
    preset: "ts-jest",
    testEnvironment: "node",
    roots: ["<rootDir>/tests"],
    testMatch: ["**/*.test.ts"],
    collectCoverageFrom: ["src/**/*.ts", "!src/**/*.d.ts", "!src/server.ts", "!src/**/*.model.ts"],
    coverageThreshold: {
        global: {
            branches: 60,
            functions: 60,
            lines: 60,
            statements: 60,
        },
    },
    setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
        "^@modules/(.*)$": "<rootDir>/src/modules/$1",
        "^@shared/(.*)$": "<rootDir>/src/shared/$1",
    },
    testTimeout: 10000,
};