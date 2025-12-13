import { z } from "zod";

export const RegisterSchema = z.object({
    email: z.email(),
    username: z.string().min(3),
    password: z.string().min(6),
});

export const LoginSchema = z
    .object({
        email: z.email().optional(),
        username: z.string().min(3).optional(),
        password: z.string().min(6),
    })
    .refine(
        (data) => {
            return (data.email && !data.username) || (!data.email && data.username);
        },
        {
            message: "Provide either email or username, not both",
        },
    );

export const RefreshTokenSchema = z.object({
    refreshToken: z.string().min(1, "Refresh token is required"),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
export type LoginDto = z.infer<typeof LoginSchema>;
export type RefreshTokenDto = z.infer<typeof RefreshTokenSchema>;
