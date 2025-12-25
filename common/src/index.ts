import z, { email } from 'zod';

export const signupInput = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().optional(),
})
export const signinInput = z.object({
    email: z.string().email(),
    password: z.string().min(8),
})
export const createPostInput = z.object({
    title: z.string(),
    content: z.string(),
})
export const updatePostInput = z.object({
    title: z.string(),
    content: z.string(),
    id: z.number()
})

export type UpdatePostInput = z.infer<typeof updatePostInput>
export type CreatePostInput = z.infer<typeof createPostInput>
export type SigninInput = z.infer<typeof signinInput>
export type SignupInput = z.infer<typeof signupInput>