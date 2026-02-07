import { z } from "@medusajs/framework/zod"
import { createSelectParams } from "../../../utils/validators"

export const StoreGetOperatorParams = createSelectParams()

export type StoreGetOperatorParamsType = z.infer<typeof StoreGetOperatorParams>
