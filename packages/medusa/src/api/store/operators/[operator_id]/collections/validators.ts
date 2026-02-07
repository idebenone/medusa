import { z } from "@medusajs/framework/zod"
import {
  createFindParams,
  createOperatorMap,
} from "../../../../utils/validators"

export const StoreGetOperatorCollectionsParams = createFindParams({
  offset: 0,
  limit: 10,
  order: "-created_at",
}).merge(
  z.object({
    q: z.string().optional(),
    id: z.union([z.string(), z.array(z.string())]).optional(),
    title: z.union([z.string(), z.array(z.string())]).optional(),
    handle: z.union([z.string(), z.array(z.string())]).optional(),
    created_at: createOperatorMap().optional(),
    updated_at: createOperatorMap().optional(),
  })
)

export type StoreGetOperatorCollectionsParamsType = z.infer<
  typeof StoreGetOperatorCollectionsParams
>
