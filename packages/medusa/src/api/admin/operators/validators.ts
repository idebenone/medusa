import { z } from "@medusajs/framework/zod"
import {
  createFindParams,
  createOperatorMap,
  createSelectParams,
} from "../../utils/validators"

export const AdminGetOperatorParams = createSelectParams()

export type AdminGetOperatorsParamsType = z.infer<typeof AdminGetOperatorsParams>
export const AdminGetOperatorsParams = createFindParams({
  offset: 0,
  limit: 50,
}).merge(
  z.object({
    q: z.string().optional(),
    id: z.union([z.string(), z.array(z.string())]).optional(),
    created_at: createOperatorMap().optional(),
    updated_at: createOperatorMap().optional(),
    deleted_at: createOperatorMap().optional(),
    email: z.string().nullish(),
    first_name: z.string().nullish(),
    last_name: z.string().nullish(),
    location: z.string().nullish(),
    gender: z.string().nullish(),
  })
)

export type AdminCreateOperatorType = z.infer<typeof AdminCreateOperator>
export const AdminCreateOperator = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  first_name: z.string().nullish(),
  last_name: z.string().nullish(),
  avatar_url: z.string().nullish(),
  metadata: z.record(z.unknown()).nullish(),
  age: z.number().int().positive().nullish(),
  phone: z.string().nullish(),
  socials: z
    .object({
      instagram: z.string().nullish(),
      facebook: z.string().nullish(),
    })
    .nullish(),
  gender: z.string().nullish(),
  dob: z.coerce.date().nullish(),
  location: z.string().nullish(),
})

export type AdminUpdateOperatorType = z.infer<typeof AdminUpdateOperator>
export const AdminUpdateOperator = z.object({
  first_name: z.string().nullish(),
  last_name: z.string().nullish(),
  avatar_url: z.string().nullish(),
  metadata: z.record(z.unknown()).nullish().optional(),
  age: z.number().int().positive().nullish(),
  phone: z.string().nullish(),
  socials: z
    .object({
      instagram: z.string().nullish(),
      facebook: z.string().nullish(),
    })
    .nullish(),
  gender: z.string().nullish(),
  dob: z.coerce.date().nullish(),
  location: z.string().nullish(),
})
