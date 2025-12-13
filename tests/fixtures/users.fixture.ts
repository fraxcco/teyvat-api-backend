import { User, IUser } from "../../src/modules/users/user.model";

export const createTestUser = async (overrides: Partial<IUser> = {}): Promise<IUser> => {
    const defaultUser = {
        email: `test-${Date.now()}@example.com`,
        username: `testuser-${Date.now()}`,
        password: "password123",
        ...overrides,
    };

    const user = new User(defaultUser);
    await user.save();
    return user;
};