import { z } from "zod";


export const usersSchema = z.object({
    active : z.boolean(),
    created_at : z.string().date(),
    email: z.string().email(),
    email_verified_at : z.string().date(),
    id: z.string(),
    name: z.string(),
    tipo: z.enum(["individual", "admin", "empresa"]),
    phoneNumber : z.number(),
    fromLegacy: z.boolean()
})

export type UsersSchema = z.infer< typeof usersSchema>